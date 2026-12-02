/**
 * ReadMap – Reading Path Engine
 * 
 * Deterministic engine that generates personalized reading paths
 * based on verified book relationships.
 */

import {
  Book,
  Connection,
  ImportanceLevel,
  PathMode,
  PathBook,
  ReadingPath,
  SpoilerLevel,
  ConnectionType,
} from '@/types/database';

// Importance weights used for ranking
const IMPORTANCE_WEIGHTS: Record<ImportanceLevel, number> = {
  required: 100,
  strongly_recommended: 80,
  recommended: 60,
  optional: 20,
  informational: 5,
};

// Which importance levels are included in each path mode
const MODE_FILTERS: Record<PathMode, ImportanceLevel[]> = {
  quick: ['required'],
  recommended: ['required', 'strongly_recommended', 'recommended'],
  complete: ['required', 'strongly_recommended', 'recommended', 'optional'],
};

interface EngineInput {
  targetBook: Book;
  allConnections: Connection[]; // Only verified connections should be passed in
  allBooks: Book[];
  completedBookIds: Set<string>;
  mode: PathMode;
  spoilerLevel: SpoilerLevel;
}

/**
 * Main entry point for generating a reading path
 */
export function generateReadingPath(input: EngineInput): ReadingPath {
  const { targetBook, allConnections, allBooks, completedBookIds, mode, spoilerLevel } = input;

  // 1. Filter connections by verification (should already be verified) and mode
  const allowedImportances = new Set(MODE_FILTERS[mode]);
  const relevantConnections = allConnections.filter(
    (c) =>
      c.verification_status === 'verified' &&
      allowedImportances.has(c.importance) &&
      (c.to_book_id === targetBook.id || c.from_book_id === targetBook.id)
  );

  // 2. Build predecessor map (books that should be read before the target)
  // We treat "from_book → to_book" as from_book is a predecessor of to_book
  const predecessors = new Map<string, { bookId: string; connection: Connection }[]>();

  function addPredecessor(bookId: string, predId: string, connection: Connection) {
    if (!predecessors.has(bookId)) {
      predecessors.set(bookId, []);
    }
    const list = predecessors.get(bookId)!;
    if (!list.find((p) => p.bookId === predId)) {
      list.push({ bookId: predId, connection });
    }
  }

  // Collect all books that lead to the target (recursively)
  const visited = new Set<string>();
  const queue: string[] = [targetBook.id];

  while (queue.length > 0) {
    const currentId = queue.shift()!;
    if (visited.has(currentId)) continue;
    visited.add(currentId);

    // Find connections where current book is the "to" book (i.e. predecessors point to it)
    const incoming = allConnections.filter(
      (c) =>
        c.to_book_id === currentId &&
        c.verification_status === 'verified' &&
        allowedImportances.has(c.importance)
    );

    for (const conn of incoming) {
      addPredecessor(currentId, conn.from_book_id, conn);
      if (!visited.has(conn.from_book_id)) {
        queue.push(conn.from_book_id);
      }
    }
  }

  // 3. Detect simple cycles (basic protection)
  // For Milestone 1 we do a simple check; more advanced cycle handling can come later
  const warnings: string[] = [];

  // 4. Topological-style ordering (Kahn-inspired simplified version)
  const bookMap = new Map(allBooks.map((b) => [b.id, b]));
  const pathBooks: PathBook[] = [];
  const added = new Set<string>();

  // Helper to get all required predecessors of a book
  function getOrderedPredecessors(bookId: string, depth = 0): void {
    if (depth > 50) {
      warnings.push('Possible deep or circular dependency detected. Data review recommended.');
      return;
    }

    const preds = predecessors.get(bookId) || [];

    // Sort predecessors by importance (highest first)
    preds.sort(
      (a, b) =>
        IMPORTANCE_WEIGHTS[b.connection.importance] -
        IMPORTANCE_WEIGHTS[a.connection.importance]
    );

    for (const pred of preds) {
      if (!added.has(pred.bookId)) {
        getOrderedPredecessors(pred.bookId, depth + 1);

        const book = bookMap.get(pred.bookId);
        if (book && !added.has(pred.bookId)) {
          const isCompleted = completedBookIds.has(pred.bookId);
          pathBooks.push({
            book,
            reason: buildReason(pred.connection, spoilerLevel),
            importance: pred.connection.importance,
            connection_type: pred.connection.connection_type,
            is_completed: isCompleted,
            order: pathBooks.length + 1,
          });
          added.add(pred.bookId);
        }
      }
    }
  }

  // Build the path leading up to the target
  getOrderedPredecessors(targetBook.id);

  // Finally add the target book itself
  pathBooks.push({
    book: targetBook,
    reason: 'Your target book',
    importance: 'required',
    is_completed: completedBookIds.has(targetBook.id),
    order: pathBooks.length + 1,
  });

  const completedCount = pathBooks.filter((p) => p.is_completed).length;
  const remainingCount = pathBooks.length - completedCount;

  return {
    target_book: targetBook,
    mode,
    spoiler_level: spoilerLevel,
    path: pathBooks,
    completed_count: completedCount,
    remaining_count: remainingCount,
    warnings: warnings.length > 0 ? warnings : undefined,
  };
}

/**
 * Build a spoiler-aware reason string
 */
function buildReason(connection: Connection, spoilerLevel: SpoilerLevel): string {
  const typeLabels: Record<ConnectionType, string> = {
    story_dependency: 'Story dependency',
    spin_off: 'Spin-off relationship',
    character_introduction: 'Important character introduction',
    character_crossover: 'Character crossover',
    author_recommended: 'Author recommended',
    shared_universe: 'Shared universe',
    cameo: 'Cameo appearance',
    timeline_overlap: 'Overlapping timeline',
    next_generation: 'Next-generation connection',
    same_series: 'Same series',
  };

  const base = typeLabels[connection.connection_type] || 'Related book';

  if (spoilerLevel === 'minimal') {
    return base;
  }

  if (spoilerLevel === 'standard') {
    return connection.notes
      ? `${base}: ${connection.notes.substring(0, 120)}${connection.notes.length > 120 ? '...' : ''}`
      : base;
  }

  // Full
  return connection.notes ? `${base}: ${connection.notes}` : base;
}

/**
 * Helper: Filter connections that should be included for a given mode
 */
export function filterConnectionsForMode(
  connections: Connection[],
  mode: PathMode
): Connection[] {
  const allowed = new Set(MODE_FILTERS[mode]);
  return connections.filter(
    (c) => c.verification_status === 'verified' && allowed.has(c.importance)
  );
}

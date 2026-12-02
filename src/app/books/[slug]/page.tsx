import Link from 'next/link';
import { notFound } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { generateReadingPath } from '@/lib/reading-path-engine';
import { PathMode } from '@/types/database';
import ReadingPathDisplay from '@/components/ReadingPathDisplay';

export const dynamic = 'force-dynamic';

async function getBookBySlug(slug: string) {
  const { data: book, error } = await supabase
    .from('books')
    .select(`
      *,
      authors ( id, name, slug ),
      series ( id, name, slug )
    `)
    .eq('slug', slug)
    .single();

  if (error || !book) return null;
  return book;
}

async function getAllBooksAndConnections() {
  const [booksResult, connectionsResult] = await Promise.all([
    supabase.from('books').select('*'),
    supabase
      .from('connections')
      .select('*')
      .eq('verification_status', 'verified'),
  ]);

  return {
    books: booksResult.data || [],
    connections: connectionsResult.data || [],
  };
}

export default async function BookDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ mode?: string }>;
}) {
  const { slug } = await params;
  const { mode: modeParam } = await searchParams;

  const book = await getBookBySlug(slug);
  if (!book) notFound();

  const { books, connections } = await getAllBooksAndConnections();

  const mode = (['quick', 'recommended', 'complete'].includes(modeParam || '')
    ? modeParam
    : 'recommended') as PathMode;

  // For now we pass an empty completed set (no user login yet)
  const completedBookIds = new Set<string>();

  const readingPath = generateReadingPath({
    targetBook: book,
    allConnections: connections,
    allBooks: books,
    completedBookIds,
    mode,
    spoilerLevel: 'standard',
  });

  return (
    <main className="min-h-screen bg-gradient-to-b from-rose-50 to-white">
      <div className="max-w-3xl mx-auto px-6 py-12">
        {/* Back link */}
        <Link
          href="/books"
          className="text-rose-600 hover:text-rose-800 text-sm font-medium"
        >
          ← All Books
        </Link>

        {/* Book Header */}
        <div className="mt-4 mb-8">
          <h1 className="text-3xl font-bold text-gray-900">{book.title}</h1>
          <p className="text-gray-600 mt-1">
            {book.authors?.name}
            {book.series?.name && (
              <span>
                {' '}
                · {book.series.name}
                {book.series_position && ` #${book.series_position}`}
              </span>
            )}
          </p>
        </div>

        {/* Path Mode Selector */}
        <div className="bg-white rounded-xl border border-rose-100 p-4 mb-8">
          <p className="text-sm font-medium text-gray-700 mb-3">
            Choose your reading path:
          </p>
          <div className="flex flex-wrap gap-2">
            {(['quick', 'recommended', 'complete'] as PathMode[]).map((m) => (
              <Link
                key={m}
                href={`/books/${slug}?mode=${m}`}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  mode === m
                    ? 'bg-rose-600 text-white'
                    : 'bg-rose-50 text-rose-700 hover:bg-rose-100'
                }`}
              >
                {m.charAt(0).toUpperCase() + m.slice(1)} Path
              </Link>
            ))}
          </div>
        </div>

        {/* Reading Path Results */}
        <ReadingPathDisplay path={readingPath} />
      </div>
    </main>
  );
}

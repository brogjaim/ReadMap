// ReadMap Database Types

export type ConnectionType =
  | 'story_dependency'
  | 'spin_off'
  | 'character_introduction'
  | 'character_crossover'
  | 'author_recommended'
  | 'shared_universe'
  | 'cameo'
  | 'timeline_overlap'
  | 'next_generation'
  | 'same_series';

export type ImportanceLevel =
  | 'required'
  | 'strongly_recommended'
  | 'recommended'
  | 'optional'
  | 'informational';

export type VerificationStatus =
  | 'proposed'
  | 'verified'
  | 'rejected'
  | 'needs_review';

export type ReadingStatus =
  | 'want_to_read'
  | 'reading'
  | 'read'
  | 'did_not_finish';

export type SpoilerLevel = 'minimal' | 'standard' | 'full';

export type PathMode = 'quick' | 'recommended' | 'complete';

export interface Author {
  id: string;
  name: string;
  slug: string;
  bio?: string | null;
  website_url?: string | null;
  created_at: string;
  updated_at: string;
}

export interface Universe {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  primary_author_id?: string | null;
  created_at: string;
  updated_at: string;
}

export interface Series {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  author_id: string;
  universe_id?: string | null;
  created_at: string;
  updated_at: string;
}

export interface Book {
  id: string;
  title: string;
  slug: string;
  author_id: string;
  series_id?: string | null;
  series_position?: number | null;
  universe_id?: string | null;
  published_date?: string | null;
  description?: string | null;
  cover_url?: string | null;
  is_released: boolean;
  created_at: string;
  updated_at: string;
}

export interface Character {
  id: string;
  name: string;
  description?: string | null;
  created_at: string;
  updated_at: string;
}

export interface Connection {
  id: string;
  from_book_id: string;
  to_book_id: string;
  connection_type: ConnectionType;
  importance: ImportanceLevel;
  notes?: string | null;
  evidence_source?: string | null;
  evidence_url?: string | null;
  verification_status: VerificationStatus;
  verified_at?: string | null;
  created_at: string;
  updated_at: string;
}

export interface UserBookStatus {
  id: string;
  user_id: string;
  book_id: string;
  status: ReadingStatus;
  rating?: number | null;
  completed_at?: string | null;
  notes?: string | null;
  created_at: string;
  updated_at: string;
}

// Reading Path Types
export interface PathBook {
  book: Book;
  reason: string;
  importance: ImportanceLevel;
  connection_type?: ConnectionType;
  is_completed: boolean;
  order: number;
}

export interface ReadingPath {
  target_book: Book;
  mode: PathMode;
  spoiler_level: SpoilerLevel;
  path: PathBook[];
  completed_count: number;
  remaining_count: number;
  warnings?: string[];
}

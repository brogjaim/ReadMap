-- ReadMap Initial Database Schema
-- Focus: Interconnected Romance & Fantasy Romance

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ======================
-- ENUMS
-- ======================

CREATE TYPE connection_type AS ENUM (
  'story_dependency',
  'spin_off',
  'character_introduction',
  'character_crossover',
  'author_recommended',
  'shared_universe',
  'cameo',
  'timeline_overlap',
  'next_generation',
  'same_series'
);

CREATE TYPE importance_level AS ENUM (
  'required',
  'strongly_recommended',
  'recommended',
  'optional',
  'informational'
);

CREATE TYPE verification_status AS ENUM (
  'proposed',
  'verified',
  'rejected',
  'needs_review'
);

CREATE TYPE reading_status AS ENUM (
  'want_to_read',
  'reading',
  'read',
  'did_not_finish'
);

CREATE TYPE spoiler_level AS ENUM (
  'minimal',
  'standard',
  'full'
);

CREATE TYPE path_mode AS ENUM (
  'quick',
  'recommended',
  'complete'
);

-- ======================
-- CORE TABLES
-- ======================

CREATE TABLE authors (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  bio TEXT,
  website_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE universes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  primary_author_id UUID REFERENCES authors(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE series (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  author_id UUID NOT NULL REFERENCES authors(id),
  universe_id UUID REFERENCES universes(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE books (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  author_id UUID NOT NULL REFERENCES authors(id),
  series_id UUID REFERENCES series(id),
  series_position INTEGER,
  universe_id UUID REFERENCES universes(id),
  published_date DATE,
  description TEXT,
  cover_url TEXT,
  is_released BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE characters (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE book_characters (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  book_id UUID NOT NULL REFERENCES books(id) ON DELETE CASCADE,
  character_id UUID NOT NULL REFERENCES characters(id) ON DELETE CASCADE,
  role TEXT, -- e.g. 'protagonist', 'love_interest', 'supporting', 'cameo'
  UNIQUE(book_id, character_id)
);

-- ======================
-- RELATIONSHIPS (Core of ReadMap)
-- ======================

CREATE TABLE connections (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  from_book_id UUID NOT NULL REFERENCES books(id) ON DELETE CASCADE,
  to_book_id UUID NOT NULL REFERENCES books(id) ON DELETE CASCADE,
  connection_type connection_type NOT NULL,
  importance importance_level NOT NULL DEFAULT 'recommended',
  notes TEXT,
  evidence_source TEXT,
  evidence_url TEXT,
  verification_status verification_status NOT NULL DEFAULT 'proposed',
  verified_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  
  -- Prevent self-connections
  CONSTRAINT different_books CHECK (from_book_id != to_book_id)
);

-- ======================
-- USER DATA
-- ======================

CREATE TABLE user_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT,
  spoiler_preference spoiler_level DEFAULT 'standard',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE user_book_status (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  book_id UUID NOT NULL REFERENCES books(id) ON DELETE CASCADE,
  status reading_status NOT NULL DEFAULT 'want_to_read',
  rating SMALLINT CHECK (rating >= 1 AND rating <= 5),
  completed_at TIMESTAMPTZ,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, book_id)
);

-- ======================
-- INDEXES
-- ======================

CREATE INDEX idx_books_author ON books(author_id);
CREATE INDEX idx_books_series ON books(series_id);
CREATE INDEX idx_books_universe ON books(universe_id);
CREATE INDEX idx_connections_from ON connections(from_book_id);
CREATE INDEX idx_connections_to ON connections(to_book_id);
CREATE INDEX idx_connections_status ON connections(verification_status);
CREATE INDEX idx_user_book_status_user ON user_book_status(user_id);
CREATE INDEX idx_user_book_status_book ON user_book_status(book_id);
CREATE INDEX idx_series_author ON series(author_id);

-- ======================
-- UPDATED_AT TRIGGER
-- ======================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_authors_updated_at BEFORE UPDATE ON authors
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_universes_updated_at BEFORE UPDATE ON universes
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_series_updated_at BEFORE UPDATE ON series
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_books_updated_at BEFORE UPDATE ON books
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_connections_updated_at BEFORE UPDATE ON connections
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_user_book_status_updated_at BEFORE UPDATE ON user_book_status
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

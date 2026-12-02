import Link from 'next/link';
import { supabase } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

async function getBooks() {
  const { data: books, error } = await supabase
    .from('books')
    .select(`
      id,
      title,
      slug,
      series_position,
      authors ( name ),
      series ( name )
    `)
    .order('title');

  if (error) {
    console.error('Error fetching books:', error);
    return [];
  }

  return books || [];
}

export default async function BooksPage() {
  const books = await getBooks();

  return (
    <main className="min-h-screen bg-gradient-to-b from-rose-50 to-white">
      <div className="max-w-5xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-10">
          <Link href="/" className="text-rose-600 hover:text-rose-800 text-sm font-medium">
            ← Back to Home
          </Link>
          <h1 className="text-3xl font-bold text-rose-900 mt-3">Browse Books</h1>
          <p className="text-gray-600 mt-1">
            Select a book to generate a personalized reading path
          </p>
        </div>

        {/* Books Grid */}
        {books.length === 0 ? (
          <div className="text-center py-20 text-gray-500">
            No books found. Make sure the seed data was loaded correctly.
          </div>
        ) : (
          <div className="grid gap-4">
            {books.map((book: any) => (
              <Link
                key={book.id}
                href={`/books/${book.slug}`}
                className="block bg-white rounded-xl border border-rose-100 p-5 hover:shadow-md hover:border-rose-200 transition-all"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">
                      {book.title}
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">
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
                  <span className="text-rose-600 text-sm font-medium">
                    View path →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

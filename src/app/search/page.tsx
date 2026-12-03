'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState('');

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const res = await fetch('/api/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: query.trim() }),
      });

      if (!res.ok) throw new Error('Search failed');

      const data = await res.json();
      setResult(data);
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-rose-50 to-white">
      <div className="max-w-3xl mx-auto px-6 py-12">
        <Link href="/" className="text-rose-600 hover:text-rose-800 text-sm font-medium">
          ← Back to Home
        </Link>

        <h1 className="text-3xl font-bold text-rose-900 mt-4 mb-2">Search Books or Authors</h1>
        <p className="text-gray-600 mb-8">
          Search for a book title or author name. Select a book to see its interconnected reading order.
        </p>

        <form onSubmit={handleSearch} className="mb-10">
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. God of Malice or Rina Kent"
              className="flex-1 px-4 py-3 rounded-xl border border-rose-200 focus:outline-none focus:ring-2 focus:ring-rose-400 text-gray-800"
            />
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 bg-rose-600 hover:bg-rose-700 disabled:bg-rose-400 text-white font-medium rounded-xl transition-colors"
            >
              {loading ? 'Searching...' : 'Search'}
            </button>
          </div>
        </form>

        {error && (
          <div className="bg-red-50 text-red-700 px-4 py-3 rounded-xl mb-6">
            {error}
          </div>
        )}

        {result && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl border border-rose-100 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Search Results</h2>
              {result.results?.map((item: any, index: number) => (
                <div key={index} className="py-3 border-b border-rose-50 last:border-0">
                  <p className="font-medium text-gray-900">{item.title}</p>
                  <p className="text-sm text-gray-500">
                    {item.author} · {item.series} #{item.seriesPosition}
                  </p>
                  {item.note && (
                    <p className="text-sm text-rose-700 mt-1">{item.note}</p>
                  )}
                </div>
              ))}
            </div>

            {result.readingOrder && (
              <div className="bg-white rounded-xl border border-rose-100 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Suggested Reading Order</h2>
                <div className="space-y-3">
                  {result.readingOrder.map((item: any) => (
                    <div key={item.order} className="flex gap-4">
                      <div className="w-8 h-8 rounded-full bg-rose-100 text-rose-700 flex items-center justify-center text-sm font-semibold flex-shrink-0">
                        {item.order}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{item.title}</p>
                        <p className="text-sm text-gray-500">{item.series}</p>
                        <p className="text-sm text-gray-600 mt-0.5">{item.reason}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-gray-400 mt-4">Source: {result.source}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}

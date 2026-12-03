import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-rose-50 to-white">
      <div className="max-w-4xl mx-auto px-6 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-rose-900 mb-4 tracking-tight">
            ReadMap
          </h1>
          <p className="text-xl text-rose-700/80 font-medium">
            Never get lost in a book universe.
          </p>
        </div>

        {/* Hero Card */}
        <div className="bg-white rounded-2xl shadow-lg border border-rose-100 p-8 mb-12">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            Find your perfect reading path
          </h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            Tell ReadMap the romance or fantasy romance book you want to read.
            We’ll show you exactly what to read first — and what you can safely
            skip — based on verified story connections, not just series order.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/search"
              className="flex-1 px-6 py-3 bg-rose-600 hover:bg-rose-700 text-white font-medium rounded-xl transition-colors text-center"
            >
              Search Books or Authors
            </Link>
            <Link
              href="/books"
              className="px-6 py-3 bg-rose-50 hover:bg-rose-100 text-rose-700 font-medium rounded-xl transition-colors text-center"
            >
              Browse Loaded Books
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <FeatureCard
            title="Quick Path"
            description="Only the essential books you need so you can reach your target as fast as possible."
          />
          <FeatureCard
            title="Recommended Path"
            description="Essential books plus meaningful character and relationship context."
          />
          <FeatureCard
            title="Complete Path"
            description="The fullest interconnected experience for readers who want everything."
          />
        </div>

        {/* Status */}
        <div className="text-center text-sm text-gray-500">
          <p>Currently in active development • Milestone 1</p>
          <p className="mt-1">Focused on Romance & Fantasy Romance</p>
        </div>
      </div>
    </main>
  );
}

function FeatureCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="bg-white rounded-xl border border-rose-100 p-6 shadow-sm">
      <h3 className="font-semibold text-rose-900 mb-2">{title}</h3>
      <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
    </div>
  );
}

import { ReadingPath } from '@/types/database';

export default function ReadingPathDisplay({ path }: { path: ReadingPath }) {
  return (
    <div className="bg-white rounded-xl border border-rose-100 overflow-hidden">
      {/* Summary */}
      <div className="px-6 py-4 bg-rose-50 border-b border-rose-100">
        <h2 className="font-semibold text-rose-900">
          {path.mode.charAt(0).toUpperCase() + path.mode.slice(1)} Reading Path
        </h2>
        <p className="text-sm text-gray-600 mt-1">
          {path.path.length} book{path.path.length !== 1 ? 's' : ''} in path
          {path.remaining_count > 0 && (
            <span> · {path.remaining_count} remaining</span>
          )}
        </p>
      </div>

      {/* Path List */}
      <div className="divide-y divide-rose-50">
        {path.path.map((item, index) => {
          const isTarget = item.book.id === path.target_book.id;

          return (
            <div
              key={item.book.id}
              className={`px-6 py-4 flex gap-4 ${
                isTarget ? 'bg-rose-50/50' : ''
              }`}
            >
              {/* Order number */}
              <div
                className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                  isTarget
                    ? 'bg-rose-600 text-white'
                    : item.is_completed
                    ? 'bg-green-100 text-green-700'
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {index + 1}
              </div>

              {/* Book info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3
                      className={`font-medium ${
                        isTarget ? 'text-rose-900' : 'text-gray-900'
                      }`}
                    >
                      {item.book.title}
                      {isTarget && (
                        <span className="ml-2 text-xs font-normal text-rose-600">
                          (Your target)
                        </span>
                      )}
                    </h3>
                    <p className="text-sm text-gray-500 mt-0.5">{item.reason}</p>
                  </div>

                  {/* Importance badge */}
                  {!isTarget && (
                    <span
                      className={`flex-shrink-0 text-xs px-2 py-1 rounded-full font-medium ${
                        item.importance === 'required'
                          ? 'bg-red-50 text-red-700'
                          : item.importance === 'strongly_recommended'
                          ? 'bg-orange-50 text-orange-700'
                          : item.importance === 'recommended'
                          ? 'bg-yellow-50 text-yellow-700'
                          : 'bg-gray-50 text-gray-600'
                      }`}
                    >
                      {item.importance.replace('_', ' ')}
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Warnings */}
      {path.warnings && path.warnings.length > 0 && (
        <div className="px-6 py-3 bg-amber-50 border-t border-amber-100 text-sm text-amber-800">
          {path.warnings.map((w, i) => (
            <p key={i}>{w}</p>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Loading() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black">
      {/* Navigation Skeleton */}
      <nav className="sticky top-0 z-50 bg-gray-900/80 backdrop-blur-xl border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between">
          <div className="h-8 w-32 bg-gray-800 rounded-xl animate-pulse" />
          <div className="flex items-center gap-4">
            <div className="h-10 w-24 bg-gray-800 rounded-xl animate-pulse" />
            <div className="h-10 w-10 bg-gray-800 rounded-xl animate-pulse" />
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header Skeleton */}
        <div className="mb-8">
          <div className="h-10 w-64 bg-gray-800 rounded-xl animate-pulse mb-4" />
          <div className="h-4 w-96 bg-gray-800 rounded animate-pulse" />
        </div>

        {/* Search and Filter Skeleton */}
        <div className="space-y-6 mb-12">
          <div className="h-14 bg-gray-800/50 border border-gray-700 rounded-2xl animate-pulse" />
          <div className="flex gap-3 flex-wrap">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="h-12 w-28 bg-gray-800/50 border border-gray-700 rounded-xl animate-pulse"
              />
            ))}
          </div>
        </div>

        {/* Products Grid Skeleton */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl overflow-hidden hover:border-gray-600/50 transition-colors animate-pulse"
            >
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 h-48 animate-pulse" />
              <div className="p-5 space-y-4">
                <div className="h-5 bg-gray-800 rounded animate-pulse" />
                <div className="h-4 bg-gray-800 rounded w-3/4 animate-pulse" />
                <div className="flex items-center justify-between">
                  <div className="h-8 w-24 bg-gray-800 rounded animate-pulse" />
                  <div className="h-6 w-16 bg-gray-800 rounded animate-pulse" />
                </div>
                <div className="h-12 bg-gradient-to-r from-gray-800 to-gray-700 rounded-xl animate-pulse" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

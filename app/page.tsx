'use client'

import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="text-center py-12">
        <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm font-medium mb-4">
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
          
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
        </p>
      </div>

      {/* App Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 p-8 hover:shadow-xl transition-shadow">
          <div className="flex items-start space-x-4">
            <div className="flex-1">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Property Value Estimator
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                Get instant property valuations based on key features like size, 
                location, and amenities.
              </p>
              <Link
                href="/app1"
                className="inline-flex items-center justify-center w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
              >
                Open Estimator
                <span className="ml-2">→</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 p-8 hover:shadow-xl transition-shadow">
          <div className="flex items-start space-x-4">
            <div className="flex-1">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Property Market Analysis
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                Explore comprehensive property market insights with interactive
                visualizations and analytics.
              </p>
              <Link
                href="/app2"
                className="inline-flex items-center justify-center w-full px-4 py-2 border border-gray-300 dark:border-gray-600 bg-transparent hover:bg-gray-50 dark:hover:bg-gray-800 rounded-md transition-colors"
              >
                View Dashboard
                <span className="ml-2">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}

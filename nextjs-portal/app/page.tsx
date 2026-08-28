import Link from "next/link";
import { Calculator, BarChart3, ArrowRight } from "lucide-react";

export default function HomePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">
          Property Intelligence Portal
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Estimate property values with our ML-powered model and explore market trends through interactive analytics.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <Link href="/estimator" className="card hover:shadow-md transition-shadow group">
          <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary-200 transition-colors">
            <Calculator className="w-6 h-6 text-primary-700" />
          </div>
          <h2 className="text-xl font-semibold text-slate-900 mb-2">Property Value Estimator</h2>
          <p className="text-slate-600 mb-4">
            Input property details and get instant price predictions. Save estimates and compare multiple properties side-by-side.
          </p>
          <span className="inline-flex items-center text-primary-600 font-medium">
            Get Started <ArrowRight className="w-4 h-4 ml-1" />
          </span>
        </Link>

        <Link href="/market" className="card hover:shadow-md transition-shadow group">
          <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-green-200 transition-colors">
            <BarChart3 className="w-6 h-6 text-green-700" />
          </div>
          <h2 className="text-xl font-semibold text-slate-900 mb-2">Market Analysis</h2>
          <p className="text-slate-600 mb-4">
            Explore market trends, run what-if scenarios, and export data for deeper analysis.
          </p>
          <span className="inline-flex items-center text-green-600 font-medium">
            Explore Data <ArrowRight className="w-4 h-4 ml-1" />
          </span>
        </Link>
      </div>
    </div>
  );
}

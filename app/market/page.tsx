"use client";

import { MarketDashboard } from "@/components/MarketDashboard";
import { ExportButton } from "@/components/ExportButton";
import { useMarketData } from "@/hooks/useMarketData";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function MarketPage() {
  const { stats, loading, error } = useMarketData();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Property Market Analysis</h1>
          <p className="text-slate-600 mt-1">Explore trends, statistics, and scenario modeling.</p>
        </div>
        <div className="flex items-center gap-3">
          <ExportButton />
          <Link href="/market/what-if" className="btn-primary text-sm">
            What-If Analysis
            <ArrowRight className="w-4 h-4 ml-1" />
          </Link>
        </div>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          {error}
        </div>
      )}

      {loading && <LoadingSpinner message="Loading market data..." />}
      {stats && <MarketDashboard stats={stats} />}
    </div>
  );
}

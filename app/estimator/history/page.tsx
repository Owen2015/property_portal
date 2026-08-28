"use client";

import { HistoryTable } from "@/components/HistoryTable";
import { usePredictions } from "@/hooks/usePredictions";

export default function HistoryPage() {
  const { history, removeFromHistory } = usePredictions();
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Estimate History</h1>
      <HistoryTable history={history} onRemove={removeFromHistory} />
    </div>
  );
}

"use client";

import { PredictionForm } from "@/components/PredictionForm";
import { PredictionChart } from "@/components/PredictionChart";
import { HistoryTable } from "@/components/HistoryTable";
import { usePredictions } from "@/hooks/usePredictions";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { formatCurrency } from "@/lib/utils";
import { DollarSign } from "lucide-react";

export default function EstimatorPage() {
  const { predictions, history, loading, error, predict, removeFromHistory } = usePredictions();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Property Value Estimator</h1>
        <p className="text-slate-600 mt-1">Enter property details to get an AI-powered price estimate.</p>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          {error}
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <PredictionForm onSubmit={predict} loading={loading} />
        </div>

        <div className="lg:col-span-2 space-y-6">
          {loading && <LoadingSpinner message="Running prediction model..." />}

          {predictions.length > 0 && !loading && (
            <div className="card bg-primary-50 border-primary-200">
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="w-5 h-5 text-primary-700" />
                <h2 className="text-lg font-semibold text-primary-900">Prediction Result</h2>
              </div>
              <p className="text-3xl font-bold text-primary-700">
                {formatCurrency(predictions[0].predicted_price)}
              </p>
              <p className="text-sm text-primary-600 mt-1">Estimated market value</p>
            </div>
          )}

          <PredictionChart predictions={predictions} />
          <HistoryTable history={history} onRemove={removeFromHistory} />
        </div>
      </div>
    </div>
  );
}

"use client";

import { HistoryEntry } from "@/types";
import { formatCurrency, formatNumber } from "@/lib/utils";
import { Clock, Trash2, ArrowRight } from "lucide-react";
import Link from "next/link";

interface HistoryTableProps {
  history: HistoryEntry[];
  onRemove: (id: string) => void;
  onCompare?: (entries: HistoryEntry[]) => void;
}

export function HistoryTable({ history, onRemove, onCompare }: HistoryTableProps) {
  if (history.length === 0) {
    return (
      <div className="card text-center py-12">
        <Clock className="w-10 h-10 text-slate-300 mx-auto mb-3" />
        <p className="text-slate-500">No estimates yet. Use the form to get started.</p>
      </div>
    );
  }

  return (
    <div className="card animate-slide-up">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-slate-900">Estimate History</h2>
        {history.length >= 2 && onCompare && (
          <Link
            href="/estimator/compare"
            className="btn-secondary text-sm"
          >
            Compare All
            <ArrowRight className="w-4 h-4 ml-1" />
          </Link>
        )}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200">
              <th className="text-left py-2 px-3 font-medium text-slate-500">Time</th>
              <th className="text-left py-2 px-3 font-medium text-slate-500">Sq Ft</th>
              <th className="text-left py-2 px-3 font-medium text-slate-500">Bed/Bath</th>
              <th className="text-left py-2 px-3 font-medium text-slate-500">Year</th>
              <th className="text-right py-2 px-3 font-medium text-slate-500">Price</th>
              <th className="py-2 px-3 w-10"></th>
            </tr>
          </thead>
          <tbody>
            {history.map((entry) => (
              <tr key={entry.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                <td className="py-2 px-3 text-slate-600">
                  {new Date(entry.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </td>
                <td className="py-2 px-3 text-slate-900">{formatNumber(entry.features.square_footage)}</td>
                <td className="py-2 px-3 text-slate-900">
                  {entry.features.bedrooms} / {entry.features.bathrooms}
                </td>
                <td className="py-2 px-3 text-slate-900">{entry.features.year_built}</td>
                <td className="py-2 px-3 text-right font-semibold text-primary-700">
                  {formatCurrency(entry.predictedPrice)}
                </td>
                <td className="py-2 px-3">
                  <button
                    onClick={() => onRemove(entry.id)}
                    className="p-1 text-slate-400 hover:text-red-500 transition-colors"
                    aria-label="Remove entry"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

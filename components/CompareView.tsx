"use client";

import { HistoryEntry } from "@/types";
import { formatCurrency, formatNumber } from "@/lib/utils";
import { ArrowLeft, Scale } from "lucide-react";
import Link from "next/link";

interface CompareViewProps {
  entries: HistoryEntry[];
}

export function CompareView({ entries }: CompareViewProps) {
  if (entries.length < 2) {
    return (
      <div className="card text-center py-12">
        <Scale className="w-10 h-10 text-slate-300 mx-auto mb-3" />
        <p className="text-slate-500">Need at least 2 estimates to compare.</p>
        <Link href="/estimator" className="btn-primary mt-4 inline-flex">
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back to Estimator
        </Link>
      </div>
    );
  }

  const features = [
    { key: "square_footage" as const, label: "Square Footage" },
    { key: "lot_size" as const, label: "Lot Size" },
    { key: "bedrooms" as const, label: "Bedrooms" },
    { key: "bathrooms" as const, label: "Bathrooms" },
    { key: "year_built" as const, label: "Year Built" },
    { key: "distance_to_city_center" as const, label: "Distance to City" },
    { key: "school_rating" as const, label: "School Rating" },
  ];

  const maxPrice = Math.max(...entries.map((e) => e.predictedPrice));

  return (
    <div className="space-y-6 animate-slide-up">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-900">Property Comparison</h2>
        <Link href="/estimator" className="btn-secondary text-sm">
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr>
              <th className="text-left py-3 px-4 bg-slate-50 border border-slate-200 font-medium text-slate-700 sticky left-0 z-10">
                Feature
              </th>
              {entries.map((entry, i) => (
                <th key={entry.id} className="text-center py-3 px-4 bg-slate-50 border border-slate-200 font-medium text-slate-700 min-w-[140px]">
                  Property {i + 1}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr className="bg-primary-50">
              <td className="py-3 px-4 border border-slate-200 font-semibold text-slate-900 sticky left-0 bg-primary-50 z-10">
                Predicted Price
              </td>
              {entries.map((entry) => (
                <td
                  key={entry.id}
                  className={`py-3 px-4 border border-slate-200 text-center font-bold ${
                    entry.predictedPrice === maxPrice ? "text-green-700" : "text-slate-900"
                  }`}
                >
                  {formatCurrency(entry.predictedPrice)}
                  {entry.predictedPrice === maxPrice && (
                    <span className="ml-1 text-xs bg-green-100 text-green-700 px-1.5 py-0.5 rounded">Best</span>
                  )}
                </td>
              ))}
            </tr>
            {features.map((feature) => {
              const values = entries.map((e) => e.features[feature.key]);
              const maxVal = Math.max(...values);
              const minVal = Math.min(...values);

              return (
                <tr key={feature.key} className="hover:bg-slate-50">
                  <td className="py-2 px-4 border border-slate-200 font-medium text-slate-700 sticky left-0 bg-white z-10">
                    {feature.label}
                  </td>
                  {entries.map((entry) => {
                    const val = entry.features[feature.key];
                    const isMax = val === maxVal && maxVal !== minVal;
                    const isMin = val === minVal && maxVal !== minVal;

                    return (
                      <td
                        key={entry.id}
                        className={`py-2 px-4 border border-slate-200 text-center ${
                          isMax ? "bg-green-50 text-green-800 font-medium" : ""
                        } ${isMin ? "bg-red-50 text-red-800" : ""}`}
                      >
                        {typeof val === "number" && val % 1 !== 0
                          ? formatNumber(val, 1)
                          : formatNumber(val)}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

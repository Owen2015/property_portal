"use client";

import { useState } from "react";
import { HouseFeatures, WhatIfScenario } from "@/types";
import { predictPrice } from "@/lib/api";
import { formatCurrency } from "@/lib/utils";
import { FlaskConical, Plus, X, ArrowRight } from "lucide-react";

const initialFeatures: HouseFeatures = {
  square_footage: 1600,
  bedrooms: 3,
  bathrooms: 2,
  year_built: 2000,
  lot_size: 7000,
  distance_to_city_center: 4.0,
  school_rating: 7.5,
};

export function WhatIfTool() {
  const [scenarios, setScenarios] = useState<WhatIfScenario[]>([]);
  const [current, setCurrent] = useState<HouseFeatures>({ ...initialFeatures });
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  const addScenario = async () => {
    if (!name.trim()) return;
    setLoading(true);
    try {
      const res = await predictPrice(current);
      const price = res.predictions[0].predicted_price;
      setScenarios((prev) => [...prev, { name: name.trim(), features: { ...current }, predictedPrice: price }]);
      setName("");
    } catch (err) {
      alert("Prediction failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const removeScenario = (index: number) => {
    setScenarios((prev) => prev.filter((_, i) => i !== index));
  };

  const handleChange = (field: keyof HouseFeatures, value: string) => {
    const num = parseFloat(value);
    setCurrent((prev) => ({ ...prev, [field]: isNaN(num) ? 0 : num }));
  };

  const fields = [
    { key: "square_footage" as const, label: "Square Footage", step: "1" },
    { key: "bedrooms" as const, label: "Bedrooms", step: "1" },
    { key: "bathrooms" as const, label: "Bathrooms", step: "0.5" },
    { key: "year_built" as const, label: "Year Built", step: "1" },
    { key: "lot_size" as const, label: "Lot Size", step: "1" },
    { key: "distance_to_city_center" as const, label: "Distance (mi)", step: "0.1" },
    { key: "school_rating" as const, label: "School Rating", step: "0.1" },
  ];

  return (
    <div className="space-y-6 animate-slide-up">
      <div className="card">
        <div className="flex items-center gap-2 mb-4">
          <FlaskConical className="w-5 h-5 text-primary-600" />
          <h2 className="text-lg font-semibold text-slate-900">What-If Analysis</h2>
        </div>
        <p className="text-sm text-slate-500 mb-4">
          Adjust property features below and add scenarios to compare different configurations.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mb-4">
          {fields.map((f) => (
            <div key={f.key}>
              <label className="text-xs font-medium text-slate-600">{f.label}</label>
              <input
                type="number"
                step={f.step}
                value={current[f.key]}
                onChange={(e) => handleChange(f.key, e.target.value)}
                className="input-field text-sm mt-1"
              />
            </div>
          ))}
        </div>

        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Scenario name..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addScenario()}
            className="input-field flex-1 text-sm"
          />
          <button
            onClick={addScenario}
            disabled={loading || !name.trim()}
            className="btn-primary"
          >
            <Plus className="w-4 h-4 mr-1" />
            {loading ? "..." : "Add"}
          </button>
        </div>
      </div>

      {scenarios.length > 0 && (
        <div className="card">
          <h3 className="text-sm font-semibold text-slate-700 mb-4">Scenario Comparison</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left py-2 px-3 font-medium text-slate-500">Scenario</th>
                  <th className="text-left py-2 px-3 font-medium text-slate-500">Sq Ft</th>
                  <th className="text-left py-2 px-3 font-medium text-slate-500">Bed/Bath</th>
                  <th className="text-left py-2 px-3 font-medium text-slate-500">Year</th>
                  <th className="text-right py-2 px-3 font-medium text-slate-500">Predicted</th>
                  <th className="w-10"></th>
                </tr>
              </thead>
              <tbody>
                {scenarios.map((s, i) => (
                  <tr key={i} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="py-2 px-3 font-medium text-slate-900">{s.name}</td>
                    <td className="py-2 px-3 text-slate-600">{s.features.square_footage}</td>
                    <td className="py-2 px-3 text-slate-600">{s.features.bedrooms}/{s.features.bathrooms}</td>
                    <td className="py-2 px-3 text-slate-600">{s.features.year_built}</td>
                    <td className="py-2 px-3 text-right font-bold text-primary-700">{formatCurrency(s.predictedPrice)}</td>
                    <td className="py-2 px-3">
                      <button onClick={() => removeScenario(i)} className="text-slate-400 hover:text-red-500">
                        <X className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {scenarios.length >= 2 && (
            <div className="mt-4 p-4 bg-slate-50 rounded-lg">
              <div className="flex items-center gap-2 text-sm text-slate-700">
                <ArrowRight className="w-4 h-4 text-primary-600" />
                <span className="font-medium">Price Range:</span>
                <span>{formatCurrency(Math.min(...scenarios.map((s) => s.predictedPrice)))}</span>
                <span className="text-slate-400">—</span>
                <span>{formatCurrency(Math.max(...scenarios.map((s) => s.predictedPrice)))}</span>
                <span className="text-slate-400 ml-2">
                  (Δ {formatCurrency(Math.max(...scenarios.map((s) => s.predictedPrice)) - Math.min(...scenarios.map((s) => s.predictedPrice)))})
                </span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

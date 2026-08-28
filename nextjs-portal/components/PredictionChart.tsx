"use client";

import { useMemo } from "react";
import { PredictionResult } from "@/types";
import { formatCurrency } from "@/lib/utils";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";
import { Bar, Pie } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

interface PredictionChartProps {
  predictions: PredictionResult[];
}

export function PredictionChart({ predictions }: PredictionChartProps) {
  const barData = useMemo(() => {
    const labels = predictions.map((_, i) => `Property ${i + 1}`);
    return {
      labels,
      datasets: [
        {
          label: "Predicted Price",
          data: predictions.map((p) => p.predicted_price),
          backgroundColor: "rgba(37, 99, 235, 0.7)",
          borderColor: "rgba(37, 99, 235, 1)",
          borderWidth: 1,
          borderRadius: 6,
        },
      ],
    };
  }, [predictions]);

  const pieData = useMemo(() => {
    const features = predictions[0]?.input;
    if (!features) return null;

    return {
      labels: ["Square Footage", "Lot Size", "Bedrooms", "Bathrooms"],
      datasets: [
        {
          data: [
            features.square_footage,
            features.lot_size,
            features.bedrooms * 300,
            features.bathrooms * 300,
          ],
          backgroundColor: [
            "rgba(37, 99, 235, 0.7)",
            "rgba(16, 185, 129, 0.7)",
            "rgba(245, 158, 11, 0.7)",
            "rgba(239, 68, 68, 0.7)",
          ],
          borderWidth: 0,
        },
      ],
    };
  }, [predictions]);

  const barOptions = {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (context: { parsed: { y: number } }) => formatCurrency(context.parsed.y),
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: (value: number) => `$${(value / 1000).toFixed(0)}k`,
        },
      },
    },
  };

  if (predictions.length === 0) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-slide-up">
      <div className="card">
        <h3 className="text-sm font-semibold text-slate-700 mb-4">Price Comparison</h3>
        <Bar data={barData} options={barOptions} />
      </div>

      {pieData && predictions.length === 1 && (
        <div className="card">
          <h3 className="text-sm font-semibold text-slate-700 mb-4">Property Size Breakdown</h3>
          <Pie data={pieData} options={{ responsive: true, plugins: { legend: { position: "bottom" } } }} />
        </div>
      )}

      {predictions.length > 1 && (
        <div className="card">
          <h3 className="text-sm font-semibold text-slate-700 mb-4">Summary Statistics</h3>
          <div className="space-y-3">
            {[
              { label: "Highest", value: Math.max(...predictions.map((p) => p.predicted_price)) },
              { label: "Lowest", value: Math.min(...predictions.map((p) => p.predicted_price)) },
              { label: "Average", value: predictions.reduce((a, p) => a + p.predicted_price, 0) / predictions.length },
            ].map((stat) => (
              <div key={stat.label} className="flex justify-between items-center py-2 border-b border-slate-100 last:border-0">
                <span className="text-sm text-slate-600">{stat.label}</span>
                <span className="text-sm font-semibold text-slate-900">{formatCurrency(stat.value)}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

"use client";

import { useMemo } from "react";
import { MarketStats } from "@/types";
import { formatCurrency, formatNumber } from "@/lib/utils";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar, Line } from "react-chartjs-2";
import { TrendingUp, Home, DollarSign, MapPin } from "lucide-react";

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, Title, Tooltip, Legend);

interface MarketDashboardProps {
  stats: MarketStats;
}

export function MarketDashboard({ stats }: MarketDashboardProps) {
  const priceDistData = useMemo(() => ({
    labels: stats.priceDistribution.map((d) => d.range),
    datasets: [{
      label: "Properties",
      data: stats.priceDistribution.map((d) => d.count),
      backgroundColor: "rgba(37, 99, 235, 0.6)",
      borderColor: "rgba(37, 99, 235, 1)",
      borderWidth: 1,
      borderRadius: 4,
    }],
  }), [stats]);

  const yearData = useMemo(() => ({
    labels: stats.yearBuiltDistribution.map((d) => d.decade),
    datasets: [
      {
        label: "Count",
        data: stats.yearBuiltDistribution.map((d) => d.count),
        backgroundColor: "rgba(16, 185, 129, 0.6)",
        borderColor: "rgba(16, 185, 129, 1)",
        borderWidth: 1,
        yAxisID: "y",
      },
      {
        label: "Avg Price",
        data: stats.yearBuiltDistribution.map((d) => d.avgPrice),
        borderColor: "rgba(245, 158, 11, 1)",
        backgroundColor: "rgba(245, 158, 11, 0.1)",
        type: "line" as const,
        yAxisID: "y1",
        tension: 0.3,
      },
    ],
  }), [stats]);

  const bedroomData = useMemo(() => {
    const entries = Object.entries(stats.byBedrooms).sort((a, b) => parseInt(a[0]) - parseInt(b[0]));
    return {
      labels: entries.map(([k]) => `${k} BR`),
      datasets: [{
        label: "Properties",
        data: entries.map(([, v]) => v),
        backgroundColor: [
          "rgba(99, 102, 241, 0.7)",
          "rgba(236, 72, 153, 0.7)",
          "rgba(16, 185, 129, 0.7)",
          "rgba(245, 158, 11, 0.7)",
        ],
        borderRadius: 4,
      }],
    };
  }, [stats]);

  const statCards = [
    { label: "Average Price", value: formatCurrency(stats.avgPrice), icon: DollarSign, color: "text-green-600", bg: "bg-green-50" },
    { label: "Median Price", value: formatCurrency(stats.medianPrice), icon: TrendingUp, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Avg Sq Ft", value: formatNumber(stats.avgSqft), icon: Home, color: "text-purple-600", bg: "bg-purple-50" },
    { label: "Price/Sq Ft", value: `$${formatNumber(stats.pricePerSqft, 2)}`, icon: MapPin, color: "text-amber-600", bg: "bg-amber-50" },
  ];

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="card p-4">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${card.bg}`}>
                  <Icon className={`w-5 h-5 ${card.color}`} />
                </div>
                <div>
                  <p className="text-xs text-slate-500">{card.label}</p>
                  <p className="text-lg font-bold text-slate-900">{card.value}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-sm font-semibold text-slate-700 mb-4">Price Distribution</h3>
          <Bar data={priceDistData} options={{
            responsive: true,
            plugins: { legend: { display: false } },
            scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } },
          }} />
        </div>

        <div className="card">
          <h3 className="text-sm font-semibold text-slate-700 mb-4">Properties by Bedrooms</h3>
          <Bar data={bedroomData} options={{
            responsive: true,
            plugins: { legend: { display: false } },
            scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } },
          }} />
        </div>

        <div className="card lg:col-span-2">
          <h3 className="text-sm font-semibold text-slate-700 mb-4">Year Built vs Average Price</h3>
          <Line data={yearData} options={{
            responsive: true,
            scales: {
              y: { type: "linear" as const, display: true, position: "left" as const, beginAtZero: true },
              y1: { type: "linear" as const, display: true, position: "right" as const, grid: { drawOnChartArea: false }, ticks: { callback: (v: number) => `$${(v / 1000).toFixed(0)}k` } },
            },
          }} />
        </div>
      </div>
    </div>
  );
}

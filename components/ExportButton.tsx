"use client";

import { useState } from "react";
import { exportMarketData } from "@/lib/api";
import { Download, FileSpreadsheet, FileText } from "lucide-react";

export function ExportButton() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState<string | null>(null);

  const handleExport = async (format: "csv" | "pdf") => {
    setLoading(format);
    try {
      const blob = await exportMarketData(format);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `market-data.${format}`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (err) {
      alert("Export failed. Please try again.");
    } finally {
      setLoading(null);
      setOpen(false);
    }
  };

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="btn-secondary text-sm"
      >
        <Download className="w-4 h-4 mr-1" />
        Export
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-lg border border-slate-200 z-50 py-1">
            <button
              onClick={() => handleExport("csv")}
              disabled={loading === "csv"}
              className="w-full flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
            >
              <FileSpreadsheet className="w-4 h-4 text-green-600" />
              {loading === "csv" ? "Exporting..." : "CSV"}
            </button>
            <button
              onClick={() => handleExport("pdf")}
              disabled={loading === "pdf"}
              className="w-full flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
            >
              <FileText className="w-4 h-4 text-red-600" />
              {loading === "pdf" ? "Exporting..." : "PDF"}
            </button>
          </div>
        </>
      )}
    </div>
  );
}

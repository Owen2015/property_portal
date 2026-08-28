"use client";

import { useState, useCallback } from "react";
import { HouseFeatures, PredictionResult, HistoryEntry } from "@/types";
import { predictPrice } from "@/lib/api";
import { generateId } from "@/lib/utils";

export function usePredictions() {
  const [predictions, setPredictions] = useState<PredictionResult[]>([]);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const predict = useCallback(async (features: HouseFeatures | HouseFeatures[]) => {
    setLoading(true);
    setError(null);
    try {
      const response = await predictPrice(features);
      setPredictions(response.predictions);

      // Add to history
      const newEntries: HistoryEntry[] = response.predictions.map((p) => ({
        id: generateId(),
        timestamp: Date.now(),
        features: p.input,
        predictedPrice: p.predicted_price,
      }));

      setHistory((prev) => [...newEntries, ...prev].slice(0, 50));
      return response.predictions;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
  }, []);

  const removeFromHistory = useCallback((id: string) => {
    setHistory((prev) => prev.filter((h) => h.id !== id));
  }, []);

  return { predictions, history, loading, error, predict, clearHistory, removeFromHistory };
}

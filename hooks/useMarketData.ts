"use client";

import { useState, useEffect, useCallback } from "react";
import { MarketStats } from "@/types";
import { getMarketStats, getMarketData } from "@/lib/api";

export function useMarketData() {
  const [stats, setStats] = useState<MarketStats | null>(null);
  const [data, setData] = useState<unknown[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [statsRes, dataRes] = await Promise.all([
        getMarketStats(),
        getMarketData(),
      ]);
      setStats(statsRes);
      setData(dataRes);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load market data");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { stats, data, loading, error, refetch: fetchData };
}

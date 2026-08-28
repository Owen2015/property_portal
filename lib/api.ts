import { BatchPredictionResponse, ModelInfo, HealthStatus, MarketStats } from "@/types";

const PYTHON_API = "/api/python";
const JAVA_API = "/api/java";

export async function predictPrice(data: unknown): Promise<BatchPredictionResponse> {
  const res = await fetch(`${PYTHON_API}/predict2`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ data }),
  });
  if (!res.ok) throw new Error("Prediction failed");
  return res.json();
}

export async function getModelInfo(): Promise<ModelInfo> {
  const res = await fetch(`${PYTHON_API}/model-info`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch model info");
  return res.json();
}

export async function getHealth(): Promise<HealthStatus> {
  const res = await fetch(`${PYTHON_API}/health`, { cache: "no-store" });
  if (!res.ok) throw new Error("Health check failed");
  return res.json();
}

export async function getMarketStats(): Promise<MarketStats> {
  const res = await fetch(`${JAVA_API}/market/stats`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch market stats");
  return res.json();
}

export async function getMarketData(): Promise<unknown[]> {
  const res = await fetch(`${JAVA_API}/market/data`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch market data");
  return res.json();
}

export async function exportMarketData(format: "csv" | "pdf"): Promise<Blob> {
  const res = await fetch(`${JAVA_API}/market/export?format=${format}`);
  if (!res.ok) throw new Error("Export failed");
  return res.blob();
}

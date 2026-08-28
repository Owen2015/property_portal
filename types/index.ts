export interface HouseFeatures {
  square_footage: number;
  bedrooms: number;
  bathrooms: number;
  year_built: number;
  lot_size: number;
  distance_to_city_center: number;
  school_rating: number;
}

export interface PredictionResult {
  input: HouseFeatures;
  predicted_price: number;
  currency: string;
}

export interface BatchPredictionResponse {
  predictions: PredictionResult[];
  count: number;
}

export interface ModelInfo {
  model_type: string;
  features: string[];
  coefficients: Record<string, number>;
  intercept: number;
  metrics: {
    rmse: number;
    mae: number;
    r2: number;
  };
  training_samples: number;
  test_samples: number;
}

export interface HealthStatus {
  status: string;
  model_loaded: boolean;
  scaler_loaded: boolean;
  version: string;
}

export interface MarketStats {
  avgPrice: number;
  medianPrice: number;
  avgSqft: number;
  pricePerSqft: number;
  totalProperties: number;
  byBedrooms: Record<string, number>;
  priceDistribution: { range: string; count: number }[];
  yearBuiltDistribution: { decade: string; count: number; avgPrice: number }[];
}

export interface WhatIfScenario {
  name: string;
  features: HouseFeatures;
  predictedPrice: number;
}

export interface HistoryEntry {
  id: string;
  timestamp: number;
  features: HouseFeatures;
  predictedPrice: number;
}

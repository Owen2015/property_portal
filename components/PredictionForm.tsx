"use client";

import { useState } from "react";
import { HouseFeatures } from "@/types";
import { cn } from "@/lib/utils";
import { Calculator, AlertCircle } from "lucide-react";

interface PredictionFormProps {
  onSubmit: (features: HouseFeatures) => void;
  loading: boolean;
}

const initialState: HouseFeatures = {
  square_footage: 1600,
  bedrooms: 3,
  bathrooms: 2,
  year_built: 2000,
  lot_size: 7000,
  distance_to_city_center: 4.0,
  school_rating: 7.5,
};

export function PredictionForm({ onSubmit, loading }: PredictionFormProps) {
  const [features, setFeatures] = useState<HouseFeatures>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof HouseFeatures, string>>>({});

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof HouseFeatures, string>> = {};

    if (features.square_footage <= 0) newErrors.square_footage = "Must be greater than 0";
    if (features.bedrooms < 0 || features.bedrooms > 20) newErrors.bedrooms = "Must be between 0 and 20";
    if (features.bathrooms < 0 || features.bathrooms > 20) newErrors.bathrooms = "Must be between 0 and 20";
    if (features.year_built < 1800 || features.year_built > 2100) newErrors.year_built = "Must be between 1800 and 2100";
    if (features.lot_size <= 0) newErrors.lot_size = "Must be greater than 0";
    if (features.distance_to_city_center < 0) newErrors.distance_to_city_center = "Must be 0 or greater";
    if (features.school_rating < 0 || features.school_rating > 10) newErrors.school_rating = "Must be between 0 and 10";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

   const features2list= (features) => {
    l=[[features.square_footage,features.bedrooms, features.bathrooms, features.year_built, features.log_size, features.distance_to_city_center, features.school_rating]];
	return l;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(features);
/*     onSubmit(features2list(features));*/

    }
  };

  const handleChange = (field: keyof HouseFeatures, value: string) => {
    const numValue = field === "bathrooms" || field === "school_rating" || field === "distance_to_city_center"
      ? parseFloat(value)
      : parseInt(value, 10);

    setFeatures((prev) => ({ ...prev, [field]: isNaN(numValue) ? 0 : numValue }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const fields: { key: keyof HouseFeatures; label: string; step?: string; min?: number; max?: number }[] = [
    { key: "square_footage", label: "Square Footage", min: 1 },
    { key: "bedrooms", label: "Bedrooms", min: 0, max: 20 },
    { key: "bathrooms", label: "Bathrooms", step: "0.5", min: 0, max: 20 },
    { key: "year_built", label: "Year Built", min: 1800, max: 2100 },
    { key: "lot_size", label: "Lot Size (sq ft)", min: 1 },
    { key: "distance_to_city_center", label: "Distance to City Center (miles)", step: "0.1", min: 0 },
    { key: "school_rating", label: "School Rating (0-10)", step: "0.1", min: 0, max: 10 },
  ];

  return (
    <form onSubmit={handleSubmit} className="card animate-slide-up">
      <div className="flex items-center gap-2 mb-6">
        <Calculator className="w-5 h-5 text-primary-600" />
        <h2 className="text-lg font-semibold text-slate-900">Property Details</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {fields.map((field) => (
          <div key={field.key}>
            <label htmlFor={field.key} className="label">
              {field.label}
            </label>
            <input
              id={field.key}
              type="number"
              step={field.step || "1"}
              min={field.min}
              max={field.max}
              value={features[field.key]}
              onChange={(e) => handleChange(field.key, e.target.value)}
              className={cn("input-field", errors[field.key] && "border-red-300 focus:border-red-500 focus:ring-red-500")}
              aria-invalid={!!errors[field.key]}
              aria-describedby={errors[field.key] ? `${field.key}-error` : undefined}
            />
            {errors[field.key] && (
              <p id={`${field.key}-error`} className="mt-1 text-sm text-red-600 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors[field.key]}
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="mt-6">
        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full sm:w-auto"
        >
          {loading ? "Calculating..." : "Estimate Price"}
        </button>
      </div>
    </form>
  );
}

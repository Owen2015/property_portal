"use client";

import { CompareView } from "@/components/CompareView";
import { usePredictions } from "@/hooks/usePredictions";

export default function ComparePage() {
  const { history } = usePredictions();
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <CompareView entries={history} />
    </div>
  );
}

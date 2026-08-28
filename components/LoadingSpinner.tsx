"use client";

import { Loader2 } from "lucide-react";

interface LoadingSpinnerProps {
  message?: string;
}

export function LoadingSpinner({ message = "Loading..." }: LoadingSpinnerProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 animate-fade-in">
      <Loader2 className="w-10 h-10 text-primary-600 animate-spin mb-3" />
      <p className="text-slate-500 text-sm">{message}</p>
    </div>
  );
}

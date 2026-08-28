import { WhatIfTool } from "@/components/WhatIfTool";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function WhatIfPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <Link href="/market" className="inline-flex items-center text-sm text-slate-600 hover:text-slate-900 mb-4">
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back to Market Analysis
        </Link>
        <h1 className="text-2xl font-bold text-slate-900">What-If Scenario Analysis</h1>
      </div>
      <WhatIfTool />
    </div>
  );
}

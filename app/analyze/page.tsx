import type { Metadata } from "next";
import { Suspense } from "react";
import { AnalyzerClient } from "@/components/AnalyzerClient";

export const metadata: Metadata = {
  title: "Lease Analyzer",
  description:
    "Paste apartment lease text and get a local, rule-based scan for common student-renter risks."
};

export default function AnalyzePage() {
  return (
    <Suspense fallback={<AnalyzerFallback />}>
      <AnalyzerClient />
    </Suspense>
  );
}

function AnalyzerFallback() {
  return (
    <div className="container-shell py-10">
      <div className="grid min-h-[520px] place-items-center rounded-[8px] border border-slate-200 bg-white">
        <p className="text-sm font-semibold text-slate-600">Loading analyzer...</p>
      </div>
    </div>
  );
}

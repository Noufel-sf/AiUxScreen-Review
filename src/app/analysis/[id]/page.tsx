import { Suspense } from "react";
import { AnalysisDetailView } from "@/components/analysis/AnalysisDetailView";

export default function AnalysisDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="h-8 w-48 rounded-md bg-neutral-200 animate-pulse" />
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7 h-96 rounded-xl bg-neutral-100 animate-pulse" />
            <div className="lg:col-span-5 h-96 rounded-xl bg-neutral-100 animate-pulse" />
          </div>
        </div>
      }
    >
      <AnalysisDetailView params={params} />
    </Suspense>
  );
}

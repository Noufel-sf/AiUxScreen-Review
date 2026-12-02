"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Plus, Search } from "lucide-react";
import { AnalysisCard } from "@/components/dashboard/AnalysisCard";
import { EmptyState } from "@/components/dashboard/EmptyState";
import { useAudit } from "@/components/providers/AuditProvider";
import { AnalysisPlatform } from "@/types/audit";

export default function HistoryPage() {
  const { analyses, deleteAnalysis, restoreDemoData } = useAudit();
  const [query, setQuery] = useState("");
  const [platformFilter, setPlatformFilter] = useState<"All" | AnalysisPlatform>(
    "All"
  );

  const filteredAnalyses = useMemo(() => {
    return analyses.filter((item) => {
      const matchesQuery = item.name
        .toLowerCase()
        .includes(query.trim().toLowerCase());
      const matchesPlatform =
        platformFilter === "All" || item.platform === platformFilter;
      return matchesQuery && matchesPlatform;
    });
  }, [analyses, query, platformFilter]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#171717]">
            Analysis History
          </h1>
          <p className="mt-1 text-sm text-[#737373]">
            Browse past interface audits and revisit annotated issue reports.
          </p>
        </div>
        <Link
          href="/analysis"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-medium text-white shadow-xs hover:bg-[#1D4ED8] transition-colors"
        >
          <Plus className="h-4 w-4" />
          New Analysis
        </Link>
      </div>

      {/* Filters */}
      {analyses.length > 0 && (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#737373]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search analyses..."
              aria-label="Search analyses"
              className="w-full rounded-lg border border-[#E5E5E5] bg-white py-2 pl-9 pr-3 text-sm text-[#171717] placeholder:text-[#737373] focus:border-[#2563EB] focus:outline-none"
            />
          </div>

          <div
            role="group"
            aria-label="Filter by platform"
            className="inline-flex items-center rounded-lg border border-[#E5E5E5] bg-white p-1"
          >
            {(["All", "Web", "Mobile", "Tablet"] as const).map((platform) => (
              <button
                key={platform}
                type="button"
                onClick={() => setPlatformFilter(platform)}
                className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                  platformFilter === platform
                    ? "bg-[#171717] text-white"
                    : "text-[#737373] hover:text-[#171717]"
                }`}
              >
                {platform}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Content */}
      {analyses.length === 0 ? (
        <EmptyState onRestoreDemo={restoreDemoData} />
      ) : filteredAnalyses.length === 0 ? (
        <div className="rounded-xl border border-[#E5E5E5] bg-white px-6 py-12 text-center">
          <p className="text-sm font-medium text-[#171717]">
            No matching analyses found
          </p>
          <p className="mt-1 text-xs text-[#737373]">
            Try clearing your search query or switching the platform filter.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredAnalyses.map((analysis) => (
            <AnalysisCard
              key={analysis.id}
              analysis={analysis}
              onDelete={deleteAnalysis}
            />
          ))}
        </div>
      )}
    </div>
  );
}

"use client";

import Link from "next/link";
import { ArrowRight, Plus, Upload } from "lucide-react";
import { AnalysisCard } from "@/components/dashboard/AnalysisCard";
import { EmptyState } from "@/components/dashboard/EmptyState";
import { useAudit } from "@/components/providers/AuditProvider";

export default function DashboardPage() {
  const { analyses, deleteAnalysis, restoreDemoData } = useAudit();

  const totalIssues = analyses.reduce((acc, a) => acc + a.issues.length, 0);
  const criticalIssues = analyses.reduce(
    (acc, a) => acc + a.issues.filter((i) => i.severity === "critical").length,
    0
  );
  const avgScore =
    analyses.length > 0
      ? Math.round(
          analyses.reduce((acc, a) => acc + a.score, 0) / analyses.length
        )
      : 0;

  const recentAnalyses = analyses.slice(0, 6);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#171717]">
            Overview
          </h1>
          <p className="mt-1 text-sm text-[#737373]">
            Review interface audits, track usability scores, and inspect design
            issues.
          </p>
        </div>
        <Link
          href="/analysis"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-medium text-white shadow-xs hover:bg-[#1D4ED8] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
        >
          <Plus className="h-4 w-4" />
          New Analysis
        </Link>
      </div>

      {/* Summary Metrics Strip */}
      <section
        aria-label="Audit summary"
        className="grid grid-cols-1 gap-4 sm:grid-cols-3"
      >
        <div className="rounded-xl border border-[#E5E5E5] bg-white p-5">
          <p className="text-xs font-medium text-[#737373]">Total audits</p>
          <p className="mt-2 font-mono text-2xl font-semibold tracking-tight text-[#171717]">
            {analyses.length}
          </p>
        </div>
        <div className="rounded-xl border border-[#E5E5E5] bg-white p-5">
          <p className="text-xs font-medium text-[#737373]">
            Average design score
          </p>
          <p className="mt-2 font-mono text-2xl font-semibold tracking-tight text-[#171717]">
            {analyses.length > 0 ? `${avgScore}/100` : "—"}
          </p>
        </div>
        <div className="rounded-xl border border-[#E5E5E5] bg-white p-5">
          <p className="text-xs font-medium text-[#737373]">Detected issues</p>
          <div className="mt-2 flex items-baseline gap-2.5">
            <p className="font-mono text-2xl font-semibold tracking-tight text-[#171717]">
              {totalIssues}
            </p>
            {criticalIssues > 0 && (
              <span className="text-xs font-medium text-red-600">
                {criticalIssues} critical
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Quick Start Banner */}
      <section className="flex flex-col gap-4 rounded-xl border border-[#E5E5E5] bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E5E5E5] bg-[#FAFAFA] text-[#2563EB]">
            <Upload className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-[#171717]">
              Audit a new interface screenshot
            </h2>
            <p className="mt-0.5 text-sm text-[#737373]">
              Drop a PNG, JPG, or WEBP screen to get annotated issue markers and
              educational fix recommendations.
            </p>
          </div>
        </div>
        <Link
          href="/analysis"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#E5E5E5] bg-white px-3.5 py-2 text-sm font-medium text-[#171717] hover:bg-neutral-50 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
        >
          <span>Open workspace</span>
          <ArrowRight className="h-4 w-4 text-[#737373]" />
        </Link>
      </section>

      {/* Recent Analyses */}
      <section aria-labelledby="recent-analyses-heading" className="space-y-4">
        <div className="flex items-center justify-between">
          <h2
            id="recent-analyses-heading"
            className="text-base font-semibold text-[#171717]"
          >
            Recent analyses
          </h2>
          {analyses.length > 0 && (
            <Link
              href="/history"
              className="text-xs font-medium text-[#2563EB] hover:underline"
            >
              View all history
            </Link>
          )}
        </div>

        {recentAnalyses.length === 0 ? (
          <EmptyState onRestoreDemo={restoreDemoData} />
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {recentAnalyses.map((analysis) => (
              <AnalysisCard
                key={analysis.id}
                analysis={analysis}
                onDelete={deleteAnalysis}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

"use client";

import { use, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Monitor, Plus, Smartphone, Tablet } from "lucide-react";
import { ScreenshotPreview } from "@/components/analysis/ScreenshotPreview";
import { IssuesPanel } from "@/components/issues/IssuesPanel";
import { useAudit } from "@/components/providers/AuditProvider";
import { getScoreLabel } from "@/lib/severity";

export function AnalysisDetailView({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { getAnalysisById } = useAudit();
  const analysis = getAnalysisById(id);

  const [selectedIssueId, setSelectedIssueId] = useState<string | null>(
    analysis?.issues[0]?.id ?? null
  );

  if (!analysis) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <div className="rounded-xl border border-[#E5E5E5] bg-white p-10">
          <h1 className="text-lg font-semibold text-[#171717]">
            Analysis not found
          </h1>
          <p className="mt-1.5 text-sm text-[#737373]">
            This audit may have been removed or is no longer in your session
            history.
          </p>
          <div className="mt-6 flex items-center justify-center gap-3">
            <Link
              href="/history"
              className="rounded-lg border border-[#E5E5E5] bg-white px-4 py-2 text-sm font-medium text-[#171717] hover:bg-neutral-50"
            >
              Back to History
            </Link>
            <Link
              href="/analysis"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-medium text-white hover:bg-[#1D4ED8]"
            >
              <Plus className="h-4 w-4" />
              New Analysis
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const scoreMeta = getScoreLabel(analysis.score);
  const PlatformIcon =
    analysis.platform === "Mobile"
      ? Smartphone
      : analysis.platform === "Tablet"
      ? Tablet
      : Monitor;

  const formattedDate = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(analysis.createdAt));

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link
            href="/history"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#737373] hover:text-[#171717] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to history</span>
          </Link>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-[#171717]">
            {analysis.name}
          </h1>
          <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs text-[#737373]">
            <span className="inline-flex items-center gap-1">
              <PlatformIcon className="h-3.5 w-3.5" />
              {analysis.platform}
            </span>
            <span>Audited {formattedDate}</span>
            <span>{analysis.issues.length} issues detected</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div
            className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium ${scoreMeta.bgClass} ${scoreMeta.colorClass}`}
          >
            <span>{scoreMeta.label}</span>
            <span className="font-mono font-semibold">
              {analysis.score}/100
            </span>
          </div>
          <Link
            href="/analysis"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#1D4ED8] transition-colors"
          >
            <Plus className="h-3.5 w-3.5" />
            New Analysis
          </Link>
        </div>
      </div>

      {/* Two-Column Results */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-7 lg:sticky lg:top-6">
          <ScreenshotPreview
            imageUrl={analysis.imageUrl}
            imageAlt={analysis.name}
            issues={analysis.issues}
            selectedIssueId={selectedIssueId}
            onSelectIssue={(issueId) => setSelectedIssueId(issueId)}
          />
        </div>
        <div className="lg:col-span-5">
          <IssuesPanel
            issues={analysis.issues}
            selectedIssueId={selectedIssueId}
            onSelectIssue={(issueId) => setSelectedIssueId(issueId)}
          />
        </div>
      </div>
    </div>
  );
}

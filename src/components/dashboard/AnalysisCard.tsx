"use client";

import Link from "next/link";
import { ArrowUpRight, Monitor, Smartphone, Tablet, Trash2 } from "lucide-react";
import { getScoreLabel } from "@/lib/severity";
import { AuditAnalysis } from "@/types/audit";

interface AnalysisCardProps {
  analysis: AuditAnalysis;
  onDelete?: (id: string) => void;
}

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(iso));
}

export function AnalysisCard({ analysis, onDelete }: AnalysisCardProps) {
  const scoreMeta = getScoreLabel(analysis.score);
  const criticalCount = analysis.issues.filter(
    (i) => i.severity === "critical"
  ).length;
  const highCount = analysis.issues.filter((i) => i.severity === "high").length;

  const PlatformIcon =
    analysis.platform === "Mobile"
      ? Smartphone
      : analysis.platform === "Tablet"
      ? Tablet
      : Monitor;

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-[#E5E5E5] bg-white transition-colors hover:border-neutral-300">
      {/* Thumbnail */}
      <Link
        href={`/analysis/${analysis.id}`}
        className="relative block aspect-[16/10] w-full overflow-hidden border-b border-[#E5E5E5] bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={analysis.imageUrl}
          alt={`Screenshot of ${analysis.name}`}
          className="h-full w-full object-cover object-top transition-transform duration-200 group-hover:scale-[1.015]"
        />
        <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5 rounded-md border border-[#E5E5E5] bg-white/95 px-2 py-1 text-[11px] font-medium text-[#171717] shadow-xs">
          <span className="font-mono font-semibold">{analysis.score}</span>
          <span className="text-[#737373]">/100</span>
        </div>
      </Link>

      {/* Body */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="flex items-start justify-between gap-2">
            <Link
              href={`/analysis/${analysis.id}`}
              className="text-sm font-semibold text-[#171717] hover:text-[#2563EB] transition-colors line-clamp-1"
            >
              {analysis.name}
            </Link>
            <span
              className={`shrink-0 rounded border px-1.5 py-0.5 text-[11px] font-medium ${scoreMeta.bgClass} ${scoreMeta.colorClass}`}
            >
              {scoreMeta.label}
            </span>
          </div>

          <div className="mt-1.5 flex items-center gap-3 text-xs text-[#737373]">
            <span className="inline-flex items-center gap-1">
              <PlatformIcon className="h-3.5 w-3.5" />
              {analysis.platform}
            </span>
            <span>{formatDate(analysis.createdAt)}</span>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-4 flex items-center justify-between border-t border-neutral-100 pt-3">
          <div className="flex items-center gap-2 text-xs">
            <span className="font-medium text-[#171717]">
              {analysis.issues.length}{" "}
              {analysis.issues.length === 1 ? "issue" : "issues"}
            </span>
            {criticalCount > 0 && (
              <span className="inline-flex items-center gap-1 text-red-700">
                <span className="h-1.5 w-1.5 rounded-full bg-red-600" />
                {criticalCount} critical
              </span>
            )}
            {criticalCount === 0 && highCount > 0 && (
              <span className="inline-flex items-center gap-1 text-orange-700">
                <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                {highCount} high
              </span>
            )}
          </div>

          <div className="flex items-center gap-1">
            {onDelete && (
              <button
                type="button"
                onClick={() => onDelete(analysis.id)}
                aria-label={`Delete ${analysis.name}`}
                className="rounded-md p-1.5 text-[#737373] hover:bg-red-50 hover:text-red-600 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            )}
            <Link
              href={`/analysis/${analysis.id}`}
              className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-[#2563EB] hover:bg-blue-50 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
            >
              <span>View</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

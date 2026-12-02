"use client";

import { ChevronDown, ChevronRight, ArrowUpRight } from "lucide-react";
import { SeverityBadge } from "@/components/ui/SeverityBadge";
import { SEVERITY_META } from "@/lib/severity";
import { AuditIssue } from "@/types/audit";

interface IssueCardProps {
  issue: AuditIssue;
  isSelected: boolean;
  isExpanded: boolean;
  onSelect: () => void;
  onToggleExpand: () => void;
  onOpenDetail: () => void;
}

export function IssueCard({
  issue,
  isSelected,
  isExpanded,
  onSelect,
  onToggleExpand,
  onOpenDetail,
}: IssueCardProps) {
  const meta = SEVERITY_META[issue.severity];

  return (
    <div
      className={`rounded-xl border border-l-[3px] bg-white transition-colors ${
        meta.borderAccent
      } ${
        isSelected
          ? "border-[#2563EB]/60 ring-1 ring-[#2563EB]/20"
          : "border-[#E5E5E5] hover:border-neutral-300"
      }`}
    >
      <div className="p-3.5">
        <div className="flex items-start gap-2.5">
          {/* Issue Number Badge */}
          <button
            type="button"
            onClick={onSelect}
            aria-label={`Locate issue ${issue.number} on screenshot`}
            className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-xs font-semibold transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${meta.markerBg}`}
          >
            {issue.number}
          </button>

          {/* Header Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  onSelect();
                  onToggleExpand();
                }}
                className="text-left text-sm font-semibold text-[#171717] hover:text-[#2563EB] transition-colors leading-snug focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] rounded"
              >
                {issue.title}
              </button>
              <button
                type="button"
                onClick={onToggleExpand}
                aria-expanded={isExpanded}
                aria-label={isExpanded ? "Collapse issue" : "Expand issue"}
                className="shrink-0 rounded p-1 text-[#737373] hover:bg-neutral-100 hover:text-[#171717]"
              >
                {isExpanded ? (
                  <ChevronDown className="h-4 w-4" />
                ) : (
                  <ChevronRight className="h-4 w-4" />
                )}
              </button>
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-2">
              <SeverityBadge severity={issue.severity} />
              <span className="rounded-md border border-[#E5E5E5] bg-[#FAFAFA] px-2 py-0.5 text-[11px] font-medium text-[#737373]">
                {issue.category}
              </span>
              <span className="text-[11px] text-[#737373] truncate">
                {issue.elementTarget}
              </span>
            </div>

            <p className="mt-2.5 text-xs text-[#737373] leading-relaxed">
              {issue.description}
            </p>
          </div>
        </div>

        {/* Expanded Summary */}
        {isExpanded && (
          <div className="mt-3.5 space-y-3 border-t border-neutral-100 pt-3.5 pl-8.5">
            <div>
              <h4 className="text-[11px] font-semibold uppercase tracking-wider text-[#737373]">
                Why it matters
              </h4>
              <p className="mt-1 text-xs text-[#171717] leading-relaxed">
                {issue.whyItMatters}
              </p>
            </div>
            <div>
              <h4 className="text-[11px] font-semibold uppercase tracking-wider text-[#737373]">
                Recommended fix
              </h4>
              <p className="mt-1 text-xs text-[#171717] leading-relaxed">
                {issue.recommendedFix}
              </p>
            </div>
            <div className="pt-1">
              <button
                type="button"
                onClick={onOpenDetail}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#2563EB] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] rounded"
              >
                <span>Read full UX explanation</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

"use client";

import {
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  Users,
  AlertTriangle,
} from "lucide-react";
import { SeverityBadge } from "@/components/ui/SeverityBadge";
import { SEVERITY_META } from "@/lib/severity";
import { AuditIssue } from "@/types/audit";

interface IssueDetailPanelProps {
  issue: AuditIssue;
  onBack: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  hasPrev: boolean;
  hasNext: boolean;
}

export function IssueDetailPanel({
  issue,
  onBack,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
}: IssueDetailPanelProps) {
  const meta = SEVERITY_META[issue.severity];

  return (
    <div className="flex flex-col rounded-xl border border-[#E5E5E5] bg-white">
      {/* Top Navigation */}
      <div className="flex items-center justify-between border-b border-[#E5E5E5] px-4 py-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#737373] hover:text-[#171717] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] rounded"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>All issues</span>
        </button>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onPrev}
            disabled={!hasPrev}
            aria-label="Previous issue"
            className="rounded-md border border-[#E5E5E5] p-1 text-[#737373] hover:bg-neutral-50 hover:text-[#171717] disabled:opacity-40 disabled:pointer-events-none"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onNext}
            disabled={!hasNext}
            aria-label="Next issue"
            className="rounded-md border border-[#E5E5E5] p-1 text-[#737373] hover:bg-neutral-50 hover:text-[#171717] disabled:opacity-40 disabled:pointer-events-none"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="space-y-5 p-5">
        {/* Title & Meta */}
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex h-6 w-6 items-center justify-center rounded-full font-mono text-xs font-semibold ${meta.markerBg}`}
            >
              {issue.number}
            </span>
            <SeverityBadge severity={issue.severity} size="md" />
            <span className="rounded-md border border-[#E5E5E5] bg-[#FAFAFA] px-2 py-0.5 text-xs font-medium text-[#737373]">
              {issue.category}
            </span>
          </div>
          <h3 className="mt-3 text-base font-semibold text-[#171717] leading-snug">
            {issue.title}
          </h3>
          <p className="mt-1 text-xs text-[#737373]">
            Target element:{" "}
            <span className="font-medium text-[#171717]">
              {issue.elementTarget}
            </span>
          </p>
        </div>

        {/* What is wrong? */}
        <section className="rounded-lg border border-[#E5E5E5] bg-[#FAFAFA] p-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#171717]">
            <AlertTriangle className="h-3.5 w-3.5 text-[#737373]" />
            <span>What is wrong?</span>
          </div>
          <p className="mt-1.5 text-sm text-[#171717] leading-relaxed">
            {issue.description}
          </p>
        </section>

        {/* Why is it a UX/UI problem? */}
        <section className="space-y-1.5">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-[#737373]">
            Why is it a UX/UI problem?
          </h4>
          <p className="text-sm text-[#171717] leading-relaxed">
            {issue.whyItMatters}
          </p>
        </section>

        {/* How does it affect users? */}
        <section className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#737373]">
            <Users className="h-3.5 w-3.5" />
            <h4>How it affects users</h4>
          </div>
          <p className="text-sm text-[#171717] leading-relaxed">
            {issue.howItAffectsUsers}
          </p>
        </section>

        {/* Recommended Fix */}
        <section className="rounded-lg border border-blue-200 bg-blue-50/50 p-4 space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#2563EB]">
            <Lightbulb className="h-3.5 w-3.5" />
            <h4>Recommended fix</h4>
          </div>
          <p className="text-sm text-[#171717] leading-relaxed">
            {issue.recommendedFix}
          </p>
        </section>

        {/* Best Practices */}
        <section className="space-y-2">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-[#737373]">
            Best practices to follow
          </h4>
          <ul className="space-y-2">
            {issue.bestPractices.map((practice, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 text-sm text-[#171717] leading-relaxed"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>{practice}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

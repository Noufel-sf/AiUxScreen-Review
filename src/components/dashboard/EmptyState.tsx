"use client";

import Link from "next/link";
import { Plus, RotateCcw, ScanSearch } from "lucide-react";

interface EmptyStateProps {
  title?: string;
  description?: string;
  onRestoreDemo?: () => void;
}

export function EmptyState({
  title = "No interface audits yet",
  description = "Upload a website or mobile app screenshot to inspect hierarchy, spacing, contrast, and usability issues.",
  onRestoreDemo,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#D4D4D4] bg-white px-6 py-16 text-center">
      <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#E5E5E5] bg-[#FAFAFA] text-[#171717]">
        <ScanSearch className="h-5 w-5" />
      </div>
      <h2 className="mt-4 text-base font-semibold text-[#171717]">{title}</h2>
      <p className="mt-1.5 max-w-md text-sm text-[#737373] leading-relaxed">
        {description}
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/analysis"
          className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-medium text-white hover:bg-[#1D4ED8] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
        >
          <Plus className="h-4 w-4" />
          New Analysis
        </Link>
        {onRestoreDemo && (
          <button
            type="button"
            onClick={onRestoreDemo}
            className="inline-flex items-center gap-2 rounded-lg border border-[#E5E5E5] bg-white px-4 py-2 text-sm font-medium text-[#171717] hover:bg-neutral-50 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <RotateCcw className="h-4 w-4 text-[#737373]" />
            Load sample audits
          </button>
        )}
      </div>
    </div>
  );
}

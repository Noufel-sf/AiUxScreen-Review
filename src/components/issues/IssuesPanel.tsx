"use client";

import { useMemo, useState } from "react";
import { Filter } from "lucide-react";
import { IssueCard } from "@/components/issues/IssueCard";
import { IssueDetailPanel } from "@/components/issues/IssueDetailPanel";
import { ALL_CATEGORIES, SEVERITY_META, SEVERITY_ORDER } from "@/lib/severity";
import { AuditIssue, IssueCategory, Severity } from "@/types/audit";

interface IssuesPanelProps {
  issues: AuditIssue[];
  selectedIssueId: string | null;
  onSelectIssue: (id: string | null) => void;
}

export function IssuesPanel({
  issues,
  selectedIssueId,
  onSelectIssue,
}: IssuesPanelProps) {
  const [severityFilter, setSeverityFilter] = useState<"all" | Severity>("all");
  const [categoryFilter, setCategoryFilter] = useState<"all" | IssueCategory>(
    "all"
  );
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [detailIssueId, setDetailIssueId] = useState<string | null>(null);

  const severityCounts = useMemo(() => {
    const counts: Record<Severity, number> = {
      critical: 0,
      high: 0,
      medium: 0,
      low: 0,
    };
    issues.forEach((issue) => {
      counts[issue.severity] += 1;
    });
    return counts;
  }, [issues]);

  const availableCategories = useMemo(() => {
    const set = new Set(issues.map((i) => i.category));
    return ALL_CATEGORIES.filter((c) => set.has(c));
  }, [issues]);

  const filteredIssues = useMemo(() => {
    return issues.filter((issue) => {
      const matchSev =
        severityFilter === "all" || issue.severity === severityFilter;
      const matchCat =
        categoryFilter === "all" || issue.category === categoryFilter;
      return matchSev && matchCat;
    });
  }, [issues, severityFilter, categoryFilter]);

  const activeDetailIssue = useMemo(() => {
    if (!detailIssueId) return null;
    return issues.find((i) => i.id === detailIssueId) ?? null;
  }, [issues, detailIssueId]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  if (activeDetailIssue) {
    const currentIndex = filteredIssues.findIndex(
      (i) => i.id === activeDetailIssue.id
    );
    const hasPrev = currentIndex > 0;
    const hasNext =
      currentIndex !== -1 && currentIndex < filteredIssues.length - 1;

    return (
      <IssueDetailPanel
        issue={activeDetailIssue}
        onBack={() => setDetailIssueId(null)}
        hasPrev={hasPrev}
        hasNext={hasNext}
        onPrev={() => {
          if (hasPrev) {
            const prevIssue = filteredIssues[currentIndex - 1];
            setDetailIssueId(prevIssue.id);
            onSelectIssue(prevIssue.id);
          }
        }}
        onNext={() => {
          if (hasNext) {
            const nextIssue = filteredIssues[currentIndex + 1];
            setDetailIssueId(nextIssue.id);
            onSelectIssue(nextIssue.id);
          }
        }}
      />
    );
  }

  return (
    <div className="space-y-4">
      {/* Filter Controls */}
      <div className="rounded-xl border border-[#E5E5E5] bg-white p-3 space-y-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSeverityFilter("all")}
            className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
              severityFilter === "all"
                ? "bg-[#171717] text-white"
                : "text-[#737373] hover:bg-neutral-100 hover:text-[#171717]"
            }`}
          >
            All ({issues.length})
          </button>
          {SEVERITY_ORDER.map((sev) => {
            const count = severityCounts[sev];
            if (count === 0) return null;
            const meta = SEVERITY_META[sev];
            const active = severityFilter === sev;

            return (
              <button
                key={sev}
                type="button"
                onClick={() => setSeverityFilter(sev)}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  active
                    ? "bg-[#171717] text-white"
                    : "text-[#737373] hover:bg-neutral-100 hover:text-[#171717]"
                }`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${meta.dotClass}`} />
                <span>
                  {meta.label} ({count})
                </span>
              </button>
            );
          })}
        </div>

        {availableCategories.length > 1 && (
          <div className="flex items-center justify-between gap-2 border-t border-neutral-100 pt-2.5">
            <label
              htmlFor="category-filter"
              className="flex items-center gap-1.5 text-xs font-medium text-[#737373]"
            >
              <Filter className="h-3.5 w-3.5" />
              <span>Category</span>
            </label>
            <select
              id="category-filter"
              value={categoryFilter}
              onChange={(e) =>
                setCategoryFilter(e.target.value as "all" | IssueCategory)
              }
              className="rounded-md border border-[#E5E5E5] bg-[#FAFAFA] px-2.5 py-1 text-xs font-medium text-[#171717] focus:border-[#2563EB] focus:outline-none"
            >
              <option value="all">All categories</option>
              {availableCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Issues List */}
      {filteredIssues.length === 0 ? (
        <div className="rounded-xl border border-[#E5E5E5] bg-white px-4 py-10 text-center">
          <p className="text-sm font-medium text-[#171717]">
            No issues match these filters
          </p>
          <p className="mt-1 text-xs text-[#737373]">
            Reset severity or category filters to view all detected issues.
          </p>
          <button
            type="button"
            onClick={() => {
              setSeverityFilter("all");
              setCategoryFilter("all");
            }}
            className="mt-3 text-xs font-medium text-[#2563EB] hover:underline"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredIssues.map((issue) => (
            <IssueCard
              key={issue.id}
              issue={issue}
              isSelected={selectedIssueId === issue.id}
              isExpanded={Boolean(expandedIds[issue.id])}
              onSelect={() => onSelectIssue(issue.id)}
              onToggleExpand={() => toggleExpand(issue.id)}
              onOpenDetail={() => {
                onSelectIssue(issue.id);
                setDetailIssueId(issue.id);
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

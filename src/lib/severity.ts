import { IssueCategory, Severity } from "@/types/audit";

export interface SeverityMeta {
  label: string;
  badgeClass: string;
  dotClass: string;
  markerBg: string;
  markerRing: string;
  borderAccent: string;
}

export const SEVERITY_ORDER: Severity[] = ["critical", "high", "medium", "low"];

export const SEVERITY_META: Record<Severity, SeverityMeta> = {
  critical: {
    label: "Critical",
    badgeClass: "bg-red-50 text-red-700 border-red-200",
    dotClass: "bg-red-600",
    markerBg: "bg-red-600 text-white",
    markerRing: "ring-red-600/30",
    borderAccent: "border-l-red-600",
  },
  high: {
    label: "High",
    badgeClass: "bg-orange-50 text-orange-700 border-orange-200",
    dotClass: "bg-orange-500",
    markerBg: "bg-orange-500 text-white",
    markerRing: "ring-orange-500/30",
    borderAccent: "border-l-orange-500",
  },
  medium: {
    label: "Medium",
    badgeClass: "bg-amber-50 text-amber-700 border-amber-200",
    dotClass: "bg-amber-500",
    markerBg: "bg-amber-500 text-white",
    markerRing: "ring-amber-500/30",
    borderAccent: "border-l-amber-500",
  },
  low: {
    label: "Low",
    badgeClass: "bg-blue-50 text-blue-700 border-blue-200",
    dotClass: "bg-blue-600",
    markerBg: "bg-blue-600 text-white",
    markerRing: "ring-blue-600/30",
    borderAccent: "border-l-blue-600",
  },
};

export const ALL_CATEGORIES: IssueCategory[] = [
  "Accessibility",
  "Hierarchy",
  "Typography",
  "Spacing",
  "Color",
  "Layout",
  "Consistency",
  "UX",
];

export function getScoreLabel(score: number): {
  label: string;
  colorClass: string;
  bgClass: string;
} {
  if (score >= 85) {
    return {
      label: "Strong",
      colorClass: "text-emerald-700",
      bgClass: "bg-emerald-50 border-emerald-200",
    };
  }
  if (score >= 70) {
    return {
      label: "Fair",
      colorClass: "text-amber-700",
      bgClass: "bg-amber-50 border-amber-200",
    };
  }
  return {
    label: "Needs work",
    colorClass: "text-red-700",
    bgClass: "bg-red-50 border-red-200",
  };
}

export type Severity = "critical" | "high" | "medium" | "low";

export type IssueCategory =
  | "Typography"
  | "Spacing"
  | "Color"
  | "Accessibility"
  | "Layout"
  | "Hierarchy"
  | "Consistency"
  | "UX";

export interface IssueMarker {
  /** Horizontal position as a percentage (0-100) of the screenshot width */
  x: number;
  /** Vertical position as a percentage (0-100) of the screenshot height */
  y: number;
}

export interface AuditIssue {
  id: string;
  number: number;
  title: string;
  description: string;
  severity: Severity;
  category: IssueCategory;
  elementTarget: string;
  whyItMatters: string;
  howItAffectsUsers: string;
  recommendedFix: string;
  bestPractices: string[];
  marker: IssueMarker;
}

export type AnalysisPlatform = "Web" | "Mobile" | "Tablet";

export interface AuditAnalysis {
  id: string;
  name: string;
  createdAt: string;
  imageUrl: string;
  score: number;
  platform: AnalysisPlatform;
  issues: AuditIssue[];
}

export type ToastVariant = "success" | "error" | "info";

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
  variant: ToastVariant;
}

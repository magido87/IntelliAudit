export type AuditScopeMode =
  | "current-workspace"
  | "git-changed-files"
  | "specific-folders"
  | "specific-files"
  | "runtime-critical";

export type AuditPriority =
  | "bugs-and-regressions"
  | "things-breaking-now"
  | "general-code-quality"
  | "runtime-critical-failures";

export type AuditDepth = "quick" | "balanced" | "deep";

export type AuditCost = "cheap" | "balanced" | "thorough";

export type AuditOutputMode =
  | "summary-only"
  | "ranked-findings"
  | "ranked-findings-and-checklist";

export type FindingSeverity = "critical" | "high" | "medium" | "low";

export type FindingConfidence = "high" | "medium" | "low";

export interface AuditScope {
  mode: AuditScopeMode;
  targets: string[];
}

export interface AuditPlan {
  scope: AuditScope;
  priority: AuditPriority;
  depth: AuditDepth;
  cost: AuditCost;
  output: AuditOutputMode;
}

export interface AuditFinding {
  severity: FindingSeverity;
  title: string;
  area: string;
  whyItMattersNow: string;
  failureMode: string;
  confidence: FindingConfidence;
}

export interface ExecutiveSummary {
  scopeReviewed: string;
  topRisk: string;
  nextStep: string;
}

export interface AuditReport {
  summary: ExecutiveSummary;
  findings: AuditFinding[];
  checklist: string[];
}

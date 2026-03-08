import type { AuditCost, AuditDepth, AuditOutputMode, AuditPriority, AuditScopeMode } from "../types.js";

export const scopeLabels: Record<AuditScopeMode, string> = {
  "current-workspace": "Current workspace",
  "git-changed-files": "Git changed files",
  "specific-folders": "Specific folders",
  "specific-files": "Specific files",
  "runtime-critical": "Runtime-critical areas only"
};

export const focusLabels: Record<AuditPriority, string> = {
  "bugs-and-regressions": "Bugs and regressions",
  "things-breaking-now": "Things breaking now",
  "general-code-quality": "General code quality",
  "runtime-critical-failures": "Runtime-critical failures"
};

export const depthLabels: Record<AuditDepth, string> = {
  quick: "Quick",
  balanced: "Balanced",
  deep: "Deep"
};

export const costLabels: Record<AuditCost, string> = {
  cheap: "Cheap",
  balanced: "Balanced",
  thorough: "Thorough"
};

export const outputLabels: Record<AuditOutputMode, string> = {
  "summary-only": "Summary only",
  "ranked-findings": "Ranked findings",
  "ranked-findings-and-checklist": "Ranked findings and checklist"
};

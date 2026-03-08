import type { AuditFinding, AuditOutputMode, AuditReport } from "../types.js";

export function formatReport(report: AuditReport, output: AuditOutputMode): string {
  const summary = {
    scopeReviewed: report.summary.scopeReviewed.trim(),
    topRisk: report.summary.topRisk.trim(),
    nextStep: report.summary.nextStep.trim()
  };
  const checklist = report.checklist.map((item) => item.trim()).filter((item) => item.length > 0);
  const lines: string[] = [
    "# Executive Summary",
    "",
    `- Scope reviewed: ${summary.scopeReviewed}`,
    `- Top risk: ${summary.topRisk}`,
    `- Next step: ${summary.nextStep}`
  ];

  if (output !== "summary-only") {
    lines.push("", "# Ranked Findings", "");

    if (report.findings.length === 0) {
      lines.push("No meaningful findings in the selected scope.");
    } else {
      sortFindings(report.findings).forEach((finding) => {
        lines.push(...formatFinding(finding), "");
      });

      while (lines[lines.length - 1] === "") {
        lines.pop();
      }
    }
  }

  if (output === "ranked-findings-and-checklist") {
    lines.push("", "# Checklist", "");

    if (checklist.length === 0) {
      lines.push("No follow-up items.");
    } else {
      checklist.forEach((item) => {
        lines.push(`- [ ] ${item}`);
      });
    }
  }

  return lines.join("\n");
}

function sortFindings(findings: AuditFinding[]): AuditFinding[] {
  return [...findings].sort((left, right) => severityRank(left.severity) - severityRank(right.severity));
}

function formatFinding(finding: AuditFinding): string[] {
  return [
    `### [${capitalize(finding.severity)}] ${finding.title.trim()}`,
    `- Area: ${finding.area.trim()}`,
    `- Why it matters now: ${finding.whyItMattersNow.trim()}`,
    `- Failure mode: ${finding.failureMode.trim()}`,
    `- Confidence: ${finding.confidence}`
  ];
}

function severityRank(value: AuditFinding["severity"]): number {
  switch (value) {
    case "critical":
      return 0;
    case "high":
      return 1;
    case "medium":
      return 2;
    case "low":
      return 3;
  }
}

function capitalize(value: string): string {
  if (value.length === 0) {
    return value;
  }

  return value[0].toUpperCase() + value.slice(1);
}

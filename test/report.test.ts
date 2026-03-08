import test from "node:test";
import assert from "node:assert/strict";

import { formatReport } from "../src/report/format.js";
import type { AuditReport } from "../src/types.js";

test("formatReport sorts findings by severity and renders the fixed summary", () => {
  const report: AuditReport = {
    summary: {
      scopeReviewed: "src/payments",
      topRisk: "retries can report false success",
      nextStep: "fix the retry error path first"
    },
    findings: [
      {
        severity: "medium",
        title: "Cache invalidation misses partial updates",
        area: "src/profile/cache.ts",
        whyItMattersNow: "stale profile data can leak into settings",
        failureMode: "users see old values after save",
        confidence: "medium"
      },
      {
        severity: "high",
        title: "Retry path can hide payment failures",
        area: "src/payments/retry.ts",
        whyItMattersNow: "callers can see a success state after an upstream failure",
        failureMode: "failed charges stop retrying",
        confidence: "high"
      }
    ],
    checklist: ["Fix the retry error path", "Re-test checkout failure handling"]
  };

  const output = formatReport(report, "ranked-findings-and-checklist");

  assert.match(output, /- Scope reviewed: src\/payments/);
  assert.match(output, /### \[High\] Retry path can hide payment failures[\s\S]*### \[Medium\] Cache invalidation misses partial updates/);
  assert.match(output, /- \[ \] Fix the retry error path/);
});

test("formatReport handles empty findings and checklist without filler tasks", () => {
  const report: AuditReport = {
    summary: {
      scopeReviewed: "src/auth",
      topRisk: "no meaningful findings",
      nextStep: "keep the current implementation under observation"
    },
    findings: [],
    checklist: []
  };

  const output = formatReport(report, "ranked-findings-and-checklist");

  assert.match(output, /No meaningful findings in the selected scope\./);
  assert.match(output, /No follow-up items\./);
});

test("formatReport trims values and respects summary-only mode", () => {
  const report: AuditReport = {
    summary: {
      scopeReviewed: " src/auth ",
      topRisk: " no major issues found ",
      nextStep: " keep the current behavior under observation "
    },
    findings: [
      {
        severity: "low",
        title: "  Minor cleanup opportunity  ",
        area: " src/auth.py ",
        whyItMattersNow: " low urgency ",
        failureMode: " maintenance drag ",
        confidence: "low"
      }
    ],
    checklist: ["  ", "Review auth flow docs  "]
  };

  const output = formatReport(report, "summary-only");

  assert.match(output, /- Scope reviewed: src\/auth/);
  assert.doesNotMatch(output, /Ranked Findings/);
  assert.doesNotMatch(output, /Checklist/);
});

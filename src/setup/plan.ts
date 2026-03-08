import { costLabels, depthLabels, focusLabels, outputLabels, scopeLabels } from "../config/options.js";
import type { AuditCost, AuditDepth, AuditOutputMode, AuditPlan, AuditPriority, AuditScope } from "../types.js";

interface PlanInput {
  scope: AuditScope;
  priority?: AuditPriority;
  depth?: AuditDepth;
  cost?: AuditCost;
  output?: AuditOutputMode;
}

const defaultPlan = {
  depth: "balanced" as const,
  cost: "balanced" as const,
  output: "ranked-findings-and-checklist" as const,
  priority: "bugs-and-regressions" as const
};

export function buildAuditPlan(input: PlanInput): AuditPlan {
  const scope = normalizeScope(input.scope);

  if (needsConcreteScope(scope)) {
    throw new Error("Runtime-critical scope needs at least one target.");
  }

  return {
    scope,
    priority: input.priority ?? defaultPlan.priority,
    depth: input.depth ?? defaultPlan.depth,
    cost: input.cost ?? defaultPlan.cost,
    output: input.output ?? defaultPlan.output
  };
}

export function renderAuditPlan(plan: AuditPlan): string {
  return [
    "## Audit Plan",
    `- Scope: ${scopeLabel(plan.scope)}`,
    `- Focus: ${focusLabels[plan.priority]}`,
    `- Depth: ${depthLabels[plan.depth]}`,
    `- Cost: ${costLabels[plan.cost]}`,
    `- Output: ${outputLabels[plan.output]}`,
    "",
    "Reply with `run audit` to continue or tell me what to change."
  ].join("\n");
}

export function needsConcreteScope(scope: AuditScope): boolean {
  return scope.mode === "runtime-critical" && scope.targets.length === 0;
}

export function scopeLabel(scope: AuditScope): string {
  if (scope.targets.length === 0) {
    return scopeLabels[scope.mode];
  }

  return `${scopeLabels[scope.mode]}: ${scope.targets.join(", ")}`;
}

function normalizeScope(scope: AuditScope): AuditScope {
  const targets = Array.from(
    new Set(scope.targets.map((target) => target.trim()).filter((target) => target.length > 0))
  );

  return {
    mode: scope.mode,
    targets
  };
}

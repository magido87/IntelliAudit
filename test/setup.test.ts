import test from "node:test";
import assert from "node:assert/strict";

import { inferCost, inferOutput, inferPriority, inferScopeMode, makeScope } from "../src/setup/interpret.js";
import { buildAuditPlan, needsConcreteScope, renderAuditPlan, scopeLabel } from "../src/setup/plan.js";

test("inferScopeMode matches changed files without false file hits", () => {
  assert.equal(inferScopeMode("audit the changed files"), "git-changed-files");
  assert.equal(inferScopeMode("look at what changed in git"), "git-changed-files");
  assert.equal(inferScopeMode("audit the current folder"), "current-workspace");
  assert.equal(inferScopeMode("just these files"), "specific-files");
  assert.equal(inferScopeMode("just these folders"), "specific-folders");
  assert.equal(inferScopeMode("runtime-critical areas only"), "runtime-critical");
  assert.equal(inferScopeMode("look at the profile page"), null);
});

test("inferPriority, cost, and output map plain language choices", () => {
  assert.equal(inferPriority("focus on things breaking now"), "things-breaking-now");
  assert.equal(inferCost("keep it cheap"), "cheap");
  assert.equal(inferCost("stay budget-conscious"), "cheap");
  assert.equal(inferOutput("give me ranked findings and a checklist"), "ranked-findings-and-checklist");
  assert.equal(inferOutput("give me the full handoff"), "ranked-findings-and-checklist");
});

test("buildAuditPlan applies defaults and normalizes scope targets", () => {
  const plan = buildAuditPlan({
    scope: makeScope("specific-folders", [" src/api ", "src/api", "src/web"])
  });

  assert.deepEqual(plan.scope.targets, ["src/api", "src/web"]);
  assert.equal(plan.depth, "balanced");
  assert.equal(plan.cost, "balanced");
  assert.equal(plan.output, "ranked-findings-and-checklist");
  assert.equal(scopeLabel(plan.scope), "Specific folders: src/api, src/web");
});

test("runtime-critical scope must be concrete before plan build", () => {
  const scope = makeScope("runtime-critical");

  assert.equal(needsConcreteScope(scope), true);
  assert.throws(() => buildAuditPlan({ scope }), /Runtime-critical scope needs at least one target/);
});

test("renderAuditPlan shows user-facing labels", () => {
  const plan = buildAuditPlan({
    scope: makeScope("specific-files", ["src/server.ts"]),
    priority: "things-breaking-now",
    depth: "deep",
    cost: "thorough",
    output: "ranked-findings"
  });

  assert.match(renderAuditPlan(plan), /Scope: Specific files: src\/server\.ts/);
  assert.match(renderAuditPlan(plan), /Focus: Things breaking now/);
  assert.match(renderAuditPlan(plan), /Output: Ranked findings/);
});

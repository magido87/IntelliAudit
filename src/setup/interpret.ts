import type {
  AuditCost,
  AuditDepth,
  AuditOutputMode,
  AuditPriority,
  AuditScope,
  AuditScopeMode
} from "../types.js";

type ChoiceMap<T extends string> = Array<{
  value: T;
  terms: string[];
}>;

const scopeChoices: ChoiceMap<AuditScopeMode> = [
  {
    value: "git-changed-files",
    terms: [
      "changed files",
      "git changes",
      "git diff",
      "modified files",
      "files changed in git",
      "what changed in git"
    ]
  },
  {
    value: "current-workspace",
    terms: [
      "current workspace",
      "current folder",
      "current directory",
      "this workspace",
      "this project",
      "this repo",
      "whole project",
      "entire project",
      "everything"
    ]
  },
  {
    value: "specific-folders",
    terms: [
      "specific folder",
      "specific folders",
      "specific directory",
      "specific directories",
      "these folders",
      "these directories",
      "just these folders"
    ]
  },
  {
    value: "specific-files",
    terms: [
      "specific file",
      "specific files",
      "these files",
      "just these files"
    ]
  },
  {
    value: "runtime-critical",
    terms: [
      "runtime critical",
      "runtime-critical",
      "critical path",
      "production path",
      "hot path",
      "runtime critical areas"
    ]
  }
];

const priorityChoices: ChoiceMap<AuditPriority> = [
  {
    value: "things-breaking-now",
    terms: ["breaking now", "broken now", "urgent breakage", "active issue"]
  },
  {
    value: "runtime-critical-failures",
    terms: ["runtime critical", "runtime failures", "production failures", "critical failures"]
  },
  {
    value: "general-code-quality",
    terms: ["code quality", "maintainability", "cleanup", "general quality"]
  },
  {
    value: "bugs-and-regressions",
    terms: ["bugs", "regressions", "bug risk", "regression risk"]
  }
];

const depthChoices: ChoiceMap<AuditDepth> = [
  { value: "quick", terms: ["quick", "fast", "light", "shallow"] },
  { value: "deep", terms: ["deep", "thorough", "thorough review", "careful", "broad"] },
  { value: "balanced", terms: ["balanced", "normal", "default"] }
];

const costChoices: ChoiceMap<AuditCost> = [
  { value: "cheap", terms: ["cheap", "low cost", "budget", "minimal tokens"] },
  { value: "thorough", terms: ["thorough", "spend more", "more coverage", "higher cost"] },
  { value: "balanced", terms: ["balanced", "normal", "default"] }
];

const outputChoices: ChoiceMap<AuditOutputMode> = [
  {
    value: "ranked-findings-and-checklist",
    terms: ["checklist", "full output", "full report", "findings and checklist", "full handoff"]
  },
  {
    value: "ranked-findings",
    terms: ["ranked findings", "findings", "issues list"]
  },
  {
    value: "summary-only",
    terms: ["summary", "summary only", "short summary"]
  }
];

export function inferScopeMode(input: string): AuditScopeMode | null {
  return matchChoice(scopeChoices, input);
}

export function inferPriority(input: string): AuditPriority | null {
  return matchChoice(priorityChoices, input);
}

export function inferDepth(input: string): AuditDepth | null {
  return matchChoice(depthChoices, input);
}

export function inferCost(input: string): AuditCost | null {
  return matchChoice(costChoices, input);
}

export function inferOutput(input: string): AuditOutputMode | null {
  return matchChoice(outputChoices, input);
}

export function makeScope(mode: AuditScopeMode, targets: string[] = []): AuditScope {
  return {
    mode,
    targets
  };
}

function matchChoice<T extends string>(choices: ChoiceMap<T>, input: string): T | null {
  const normalized = normalize(input);

  for (const choice of choices) {
    if (choice.terms.some((term) => includesTerm(normalized, term))) {
      return choice.value;
    }
  }

  return null;
}

function includesTerm(input: string, term: string): boolean {
  const pattern = new RegExp(`\\b${escapeForRegex(normalize(term)).replace(/\s+/g, "\\s+")}\\b`);
  return pattern.test(input);
}

function normalize(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[-_/]+/g, " ")
    .replace(/\s+/g, " ");
}

function escapeForRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

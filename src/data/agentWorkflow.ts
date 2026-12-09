export type AgentId = "planner" | "explorer" | "implementer" | "tester" | "reviewer";
export type AgentState = "idle" | "running" | "done" | "retry" | "blocked";
export type StageId = "intake" | "plan" | "execute" | "review" | "integrate";
export type LogLevel = "info" | "warn" | "error" | "success";

export interface AgentMeta {
  id: AgentId;
  name: string;
  role: string;
}

export const agents: AgentMeta[] = [
  { id: "planner", name: "Planner", role: "Decomposes the request into ordered subtasks" },
  { id: "explorer", name: "Explorer", role: "Maps the codebase and reports call sites" },
  { id: "implementer", name: "Implementer", role: "Writes the diff against the plan" },
  { id: "tester", name: "Tester", role: "Generates and runs cases from the plan" },
  { id: "reviewer", name: "Reviewer", role: "Gates the diff before it can be integrated" },
];

export const stages: { id: StageId; label: string }[] = [
  { id: "intake", label: "Intake" },
  { id: "plan", label: "Plan" },
  { id: "execute", label: "Execute" },
  { id: "review", label: "Review" },
  { id: "integrate", label: "Integrate" },
];

export interface RunStep {
  stage: StageId;
  states: Record<AgentId, AgentState>;
  log: { level: LogLevel; message: string };
  subtasksDone: number;
  elapsedSec: number;
}

export const TOTAL_SUBTASKS = 4;

// Positional helper keeps the script below readable: planner, explorer, implementer, tester, reviewer
const st = (
  planner: AgentState,
  explorer: AgentState,
  implementer: AgentState,
  tester: AgentState,
  reviewer: AgentState
): Record<AgentId, AgentState> => ({ planner, explorer, implementer, tester, reviewer });

// A scripted run of one task through the workflow. The rejection at step 10 is
// deliberate — the retry loop is the part of the pattern worth showing.
export const runScript: RunStep[] = [
  {
    stage: "intake",
    states: st("idle", "idle", "idle", "idle", "idle"),
    log: { level: "info", message: "Task received - add role-based analytics to the orders API" },
    subtasksDone: 0,
    elapsedSec: 0,
  },
  {
    stage: "plan",
    states: st("running", "idle", "idle", "idle", "idle"),
    log: { level: "info", message: "Planner decomposing the request into subtasks" },
    subtasksDone: 0,
    elapsedSec: 3,
  },
  {
    stage: "plan",
    states: st("done", "idle", "idle", "idle", "idle"),
    log: { level: "info", message: "Plan ready - 4 subtasks identified, 2 can run in parallel" },
    subtasksDone: 0,
    elapsedSec: 9,
  },
  {
    stage: "execute",
    states: st("done", "running", "running", "idle", "idle"),
    log: { level: "info", message: "Explorer and Implementer dispatched in parallel" },
    subtasksDone: 0,
    elapsedSec: 12,
  },
  {
    stage: "execute",
    states: st("done", "done", "running", "idle", "idle"),
    log: { level: "info", message: "Explorer mapped 12 call sites across 5 files" },
    subtasksDone: 1,
    elapsedSec: 24,
  },
  {
    stage: "execute",
    states: st("done", "done", "running", "running", "idle"),
    log: { level: "info", message: "Tester generating cases from the plan" },
    subtasksDone: 1,
    elapsedSec: 31,
  },
  {
    stage: "execute",
    states: st("done", "done", "done", "running", "idle"),
    log: { level: "info", message: "Implementer produced a diff (+142 / -18)" },
    subtasksDone: 2,
    elapsedSec: 46,
  },
  {
    stage: "execute",
    states: st("done", "done", "done", "done", "idle"),
    log: { level: "warn", message: "Tester reports 2 of 14 cases failing" },
    subtasksDone: 3,
    elapsedSec: 58,
  },
  {
    stage: "review",
    states: st("done", "done", "done", "done", "running"),
    log: { level: "info", message: "Review gate checking the diff against the failing cases" },
    subtasksDone: 3,
    elapsedSec: 62,
  },
  {
    stage: "review",
    states: st("done", "done", "retry", "done", "blocked"),
    log: { level: "error", message: "Review rejected - unhandled null on an empty result set" },
    subtasksDone: 3,
    elapsedSec: 70,
  },
  {
    stage: "execute",
    states: st("done", "done", "running", "idle", "idle"),
    log: { level: "warn", message: "Implementer patching the edge case - attempt 2" },
    subtasksDone: 3,
    elapsedSec: 73,
  },
  {
    stage: "execute",
    states: st("done", "done", "done", "running", "idle"),
    log: { level: "info", message: "Re-running the suite against the patched diff" },
    subtasksDone: 3,
    elapsedSec: 88,
  },
  {
    stage: "review",
    states: st("done", "done", "done", "done", "running"),
    log: { level: "success", message: "14 of 14 cases passing - back to the review gate" },
    subtasksDone: 4,
    elapsedSec: 97,
  },
  {
    stage: "review",
    states: st("done", "done", "done", "done", "done"),
    log: { level: "success", message: "Review passed - diff approved" },
    subtasksDone: 4,
    elapsedSec: 104,
  },
  {
    stage: "integrate",
    states: st("done", "done", "done", "done", "done"),
    log: { level: "success", message: "Changes integrated to feature/role-analytics" },
    subtasksDone: 4,
    elapsedSec: 108,
  },
];

/** Panels a caption can point the visitor at. */
export type AgentGuidePanel = "diagram" | "metrics" | "agents" | "log";

/** One caption per step of runScript, in the same order. Plain language for a non-technical visitor. */
export const agentGuide: { title: string; text: string; lookAt: AgentGuidePanel }[] = [
  { title: "A task comes in", text: "The request: add role-based analytics to the orders API. Instead of one worker doing everything, the job is split across five specialists.", lookAt: "agents" },
  { title: "Planning the work", text: "The Planner breaks the request into smaller tasks and works out which ones can run at the same time.", lookAt: "diagram" },
  { title: "Plan ready", text: "Four tasks, two of which can run side by side to save time.", lookAt: "log" },
  { title: "Two specialists start at once", text: "The Explorer studies the existing code while the Implementer starts writing the change.", lookAt: "agents" },
  { title: "The code is mapped", text: "The Explorer finds the 12 places in the code the change touches, so nothing is missed.", lookAt: "log" },
  { title: "Checks are written from the plan", text: "The Tester writes checks from what the plan asks for, not from what was built, so the checks can’t simply agree with a mistake.", lookAt: "agents" },
  { title: "The change is written", text: "The Implementer finishes the code change.", lookAt: "agents" },
  { title: "Problem: 2 checks fail", text: "2 of the 14 checks fail. It’s caught here, before anything goes live.", lookAt: "log" },
  { title: "The review gate", text: "Nothing can be merged until the Reviewer approves it. The Reviewer looks at the failing checks.", lookAt: "diagram" },
  { title: "Sent back, with a reason", text: "The Reviewer rejects the change: it breaks when there are no results to show. The feedback goes straight back to the Implementer.", lookAt: "metrics" },
  { title: "Fixing the problem", text: "The Implementer fixes that case. This is the second attempt.", lookAt: "agents" },
  { title: "Checking again", text: "All the checks run again against the fixed code.", lookAt: "agents" },
  { title: "All checks pass", text: "14 of 14 checks pass, and the change goes back to the Reviewer.", lookAt: "log" },
  { title: "Approved", text: "The Reviewer approves the change.", lookAt: "diagram" },
  { title: "Done", text: "The finished change is merged with every check passing, and the rejected first attempt never reached the live system.", lookAt: "metrics" },
];

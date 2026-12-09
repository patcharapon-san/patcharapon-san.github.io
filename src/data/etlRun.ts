export type EtlNodeId =
  | "src-ops"
  | "src-asset"
  | "src-event"
  | "src-model"
  | "src-lake"
  | "adf"
  | "func"
  | "blob"
  | "sql"
  | "keyvault"
  | "insights"
  | "alerts";

export type EtlNodeState = "pending" | "running" | "done" | "late" | "failed" | "retrying";
export type EtlLogLevel = "info" | "warn" | "error" | "success";
export type SlaStatus = "on-track" | "at-risk" | "met";

export const etlSources: { id: EtlNodeId; label: string }[] = [
  { id: "src-ops", label: "Ops Telemetry" },
  { id: "src-asset", label: "Asset Metrics" },
  { id: "src-event", label: "Event History" },
  { id: "src-model", label: "Model Outputs" },
  { id: "src-lake", label: "Curated Lake" },
];

export interface EtlRunStep {
  clock: string;
  states: Partial<Record<EtlNodeId, EtlNodeState>>;
  log: { level: EtlLogLevel; message: string };
  rows: number;
  retries: number;
  alerts: number;
  sla: SlaStatus;
}

export const SLA_DEADLINE = "06:00";
export const CORRELATION_ID = "run-2f9a41";

// A single overnight run. Two things are deliberate: an upstream source misses its
// readiness window (proving the alerting path), and the transform stage hits a
// transient 429 that recovers on retry (proving the pipeline is not brittle).
// Both resolve inside the SLA, which is the point the case study makes.
export const etlRunScript: EtlRunStep[] = [
  {
    clock: "02:00",
    states: {},
    log: { level: "info", message: `Scheduler armed - consolidated dataset due by ${SLA_DEADLINE}` },
    rows: 0,
    retries: 0,
    alerts: 0,
    sla: "on-track",
  },
  {
    clock: "02:12",
    states: { "src-ops": "done" },
    log: { level: "info", message: "Ops Telemetry marked ready - 1.2M rows staged" },
    rows: 1_200_000,
    retries: 0,
    alerts: 0,
    sla: "on-track",
  },
  {
    clock: "02:31",
    states: { "src-ops": "done", "src-asset": "done" },
    log: { level: "info", message: "Asset Metrics marked ready - 486K rows staged" },
    rows: 1_686_000,
    retries: 0,
    alerts: 0,
    sla: "on-track",
  },
  {
    clock: "02:54",
    states: { "src-ops": "done", "src-asset": "done", "src-event": "done" },
    log: { level: "info", message: "Event History marked ready - 2.1M rows staged" },
    rows: 3_786_000,
    retries: 0,
    alerts: 0,
    sla: "on-track",
  },
  {
    clock: "03:20",
    states: { "src-ops": "done", "src-asset": "done", "src-event": "done", "src-model": "late" },
    log: { level: "warn", message: "Model Outputs past its readiness window - pipeline dependency unmet" },
    rows: 3_786_000,
    retries: 0,
    alerts: 0,
    sla: "at-risk",
  },
  {
    clock: "03:20",
    states: { "src-ops": "done", "src-asset": "done", "src-event": "done", "src-model": "late", alerts: "running", insights: "done" },
    log: { level: "error", message: `Alert routed to on-call - upstream Model Outputs late (${CORRELATION_ID})` },
    rows: 3_786_000,
    retries: 0,
    alerts: 1,
    sla: "at-risk",
  },
  {
    clock: "03:38",
    states: { "src-ops": "done", "src-asset": "done", "src-event": "done", "src-model": "late", "src-lake": "done", alerts: "done", insights: "done" },
    log: { level: "info", message: "Curated Lake marked ready - 940K rows staged" },
    rows: 4_726_000,
    retries: 0,
    alerts: 1,
    sla: "at-risk",
  },
  {
    clock: "04:02",
    states: { "src-ops": "done", "src-asset": "done", "src-event": "done", "src-model": "done", "src-lake": "done", alerts: "done", insights: "done" },
    log: { level: "success", message: "Model Outputs arrived - all dependencies satisfied" },
    rows: 4_726_000,
    retries: 0,
    alerts: 1,
    sla: "on-track",
  },
  {
    clock: "04:03",
    states: { "src-ops": "done", "src-asset": "done", "src-event": "done", "src-model": "done", "src-lake": "done", adf: "running", keyvault: "done", insights: "done", alerts: "done" },
    log: { level: "info", message: "Data Factory triggered - dependency-aware pipeline start" },
    rows: 4_726_000,
    retries: 0,
    alerts: 1,
    sla: "on-track",
  },
  {
    clock: "04:11",
    states: { "src-ops": "done", "src-asset": "done", "src-event": "done", "src-model": "done", "src-lake": "done", adf: "done", func: "running", keyvault: "done", insights: "done", alerts: "done" },
    log: { level: "info", message: `Functions transforming - correlation ID ${CORRELATION_ID} propagated across stages` },
    rows: 4_726_000,
    retries: 0,
    alerts: 1,
    sla: "on-track",
  },
  {
    clock: "04:26",
    states: { "src-ops": "done", "src-asset": "done", "src-event": "done", "src-model": "done", "src-lake": "done", adf: "done", func: "failed", keyvault: "done", insights: "done", alerts: "running" },
    log: { level: "error", message: "Transient throttling from Asset Metrics API (HTTP 429) - transform stage failed" },
    rows: 4_726_000,
    retries: 0,
    alerts: 2,
    sla: "at-risk",
  },
  {
    clock: "04:27",
    states: { "src-ops": "done", "src-asset": "done", "src-event": "done", "src-model": "done", "src-lake": "done", adf: "done", func: "retrying", keyvault: "done", insights: "done", alerts: "done" },
    log: { level: "warn", message: "Retry 1 of 3 with exponential backoff - failing stage only, not the whole run" },
    rows: 4_726_000,
    retries: 1,
    alerts: 2,
    sla: "at-risk",
  },
  {
    clock: "04:39",
    states: { "src-ops": "done", "src-asset": "done", "src-event": "done", "src-model": "done", "src-lake": "done", adf: "done", func: "done", keyvault: "done", insights: "done", alerts: "done" },
    log: { level: "success", message: "Transform completed - schema drift normalized across 3 optional fields" },
    rows: 4_726_000,
    retries: 1,
    alerts: 2,
    sla: "on-track",
  },
  {
    clock: "04:52",
    states: { "src-ops": "done", "src-asset": "done", "src-event": "done", "src-model": "done", "src-lake": "done", adf: "done", func: "done", blob: "done", keyvault: "done", insights: "done", alerts: "done" },
    log: { level: "info", message: "Curated zone published to Blob Storage" },
    rows: 4_726_000,
    retries: 1,
    alerts: 2,
    sla: "on-track",
  },
  {
    clock: "05:06",
    states: { "src-ops": "done", "src-asset": "done", "src-event": "done", "src-model": "done", "src-lake": "done", adf: "done", func: "done", blob: "done", sql: "done", keyvault: "done", insights: "done", alerts: "done" },
    log: { level: "success", message: "Azure SQL tables refreshed for downstream BI" },
    rows: 4_726_000,
    retries: 1,
    alerts: 2,
    sla: "met",
  },
  {
    clock: "05:06",
    states: { "src-ops": "done", "src-asset": "done", "src-event": "done", "src-model": "done", "src-lake": "done", adf: "done", func: "done", blob: "done", sql: "done", keyvault: "done", insights: "done", alerts: "done" },
    log: { level: "success", message: "Run complete - 4.7M rows published 54 minutes ahead of SLA" },
    rows: 4_726_000,
    retries: 1,
    alerts: 2,
    sla: "met",
  },
];

/** Panels a caption can point the visitor at. */
export type EtlGuidePanel = "diagram" | "metrics" | "log";

/** One caption per step of etlRunScript, in the same order. Plain language for a non-technical visitor. */
export const etlGuide: { title: string; text: string; lookAt: EtlGuidePanel }[] = [
  { title: "The overnight run is scheduled", text: `Every night, data from five systems has to be combined into one dataset before ${SLA_DEADLINE}, when the business starts using it.`, lookAt: "diagram" },
  { title: "Sources report in", text: "Ops Telemetry is ready and its 1.2 million rows are copied in. A source turns green on the diagram once it’s ready.", lookAt: "diagram" },
  { title: "A second source is ready", text: "Asset Metrics is in too. The row count climbs as each source arrives.", lookAt: "metrics" },
  { title: "Three of five ready", text: "Event History arrives. Two sources still to go.", lookAt: "diagram" },
  { title: "Problem: a source is late", text: "Model Outputs hasn’t arrived on time. Instead of building the dataset with missing data, the pipeline waits for it.", lookAt: "diagram" },
  { title: "The on-call engineer is alerted", text: "An alert goes to whoever is on call. It carries an ID that ties together every log line for this run, so the problem is quick to trace.", lookAt: "log" },
  { title: "Work carries on where it can", text: "Curated Lake arrives while the late source is being chased. The deadline is now marked at risk.", lookAt: "metrics" },
  { title: "The late data arrives", text: "Model Outputs is in. Every source is ready, so the deadline is back on track.", lookAt: "metrics" },
  { title: "Processing starts by itself", text: "With everything ready, the pipeline starts automatically. Nobody has to press a button at 4 a.m.", lookAt: "diagram" },
  { title: "Data is cleaned and combined", text: "The transform step reshapes data from all five sources into one consistent format.", lookAt: "diagram" },
  { title: "Problem: an outside system says “slow down”", text: "One source’s system is busy and turns requests away for a moment, so the transform step fails.", lookAt: "diagram" },
  { title: "Only the failed part tries again", text: "After a short wait, just the failed step retries. The work already done is kept, so no time is lost starting over.", lookAt: "diagram" },
  { title: "Recovered", text: "The retry works. Small differences in the incoming data are tidied up along the way.", lookAt: "log" },
  { title: "Results saved", text: "The finished data is saved to storage.", lookAt: "diagram" },
  { title: "Report data is ready", text: "The database behind the business reports is refreshed. The deadline is met.", lookAt: "metrics" },
  { title: "Done, 54 minutes early", text: `4.7 million rows delivered well before ${SLA_DEADLINE}. Two problems happened overnight, and the business never noticed either.`, lookAt: "metrics" },
];

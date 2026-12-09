"use client";
import { DemoGuide, PageContainer, PageHeader, guideSpot, useStepPlayer } from "@/components/ui";
import { Box, Chip, Paper, Stack, Typography } from "@mui/material";
import GridLegacy from "@mui/material/GridLegacy";
import { ds } from "@/design/tokens";
import AgentFlowDiagram from "@/components/diagrams/AgentFlowDiagram";
import {
    agents,
    stages,
    runScript,
    agentGuide,
    TOTAL_SUBTASKS,
    type AgentGuidePanel,
    type AgentState,
    type LogLevel,
} from "@/data/agentWorkflow";

const panelName: Record<AgentGuidePanel, string> = {
    diagram: "the workflow diagram",
    metrics: "the numbers",
    agents: "the agents",
    log: "the orchestration log",
};

const stateChip: Record<AgentState, { label: string; bg: string; fg: string }> = {
    idle: { label: "Idle", bg: ds("primarySoft"), fg: ds("textMuted") },
    running: { label: "Running", bg: ds("primary"), fg: ds("onPrimary") },
    done: { label: "Done", bg: ds("success"), fg: ds("onPrimary") },
    retry: { label: "Retrying", bg: ds("warning"), fg: ds("onPrimary") },
    blocked: { label: "Blocked", bg: ds("danger"), fg: ds("onPrimary") },
};

const logColor: Record<LogLevel, string> = {
    info: ds("textMuted"),
    warn: ds("warning"),
    error: ds("danger"),
    success: ds("success"),
};

const Metric = ({ label, value }: { label: string; value: string }) => (
    <Paper sx={{ p: 2, textAlign: "center", height: "100%", bgcolor: ds("surface"), border: `1px solid ${ds("border")}` }}>
        <Typography variant="h4" sx={{ fontWeight: 700, fontFamily: "var(--font-space-grotesk), sans-serif", color: ds("text") }}>
            {value}
        </Typography>
        <Typography variant="body2" sx={{ color: ds("textMuted") }}>
            {label}
        </Typography>
    </Paper>
);

export default function AgenticDemo() {
    const player = useStepPlayer(runScript.length);
    const { stepIndex } = player;
    const step = runScript[stepIndex];

    const guide = agentGuide[stepIndex];
    const spot = (panel: AgentGuidePanel) => guideSpot(panel, guide.lookAt);
    const activeAgents = agents.filter((a) => step.states[a.id] === "running").length;
    const rejections = runScript.slice(0, stepIndex + 1).filter((s) => s.log.level === "error").length;
    const currentStageIndex = stages.findIndex((s) => s.id === step.stage);

    // Newest first, so the log reads like a console
    const logEntries = runScript.slice(0, stepIndex + 1).map((s, i) => ({ ...s.log, key: i })).reverse();

    const stageChips = (
            <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap", gap: 1 }}>
                {stages.map((s, i) => (
                    <Chip
                        key={s.id}
                        label={s.label}
                        size="small"
                        sx={{
                            fontWeight: i === currentStageIndex ? 700 : 500,
                            backgroundColor: i === currentStageIndex ? ds("primary") : ds("primarySoft"),
                            color: i === currentStageIndex ? ds("onPrimary") : ds("textMuted"),
                        }}
                    />
                ))}
            </Stack>
    );

    return (
        <>
            <PageHeader back={{ href: "/demos", label: "All demos" }} eyebrow="Live demo · sample data" title="Agentic workflow" intro="How a single task moves through a multi-agent pipeline: planning, parallel execution, a review gate, and the retry loop when work is rejected." />

            <Box sx={{ py: { xs: 10, md: 14 } }}>
                <PageContainer>
                    <DemoGuide player={player} caption={guide} panelLabel={panelName[guide.lookAt]} playLabel="Play" replayLabel="Run again" extra={stageChips} />

                    {/* Diagram */}
                    <Box id={spot("diagram").id} sx={{ ...spot("diagram").sx, mb: 4 }}>
                        <Paper sx={{ p: 2, border: `1px solid ${ds("border")}`, bgcolor: ds("surface"), overflowX: "auto" }}>
                            <Box sx={{ minWidth: 1100 }}>
                                <AgentFlowDiagram states={step.states} stage={step.stage} width={1100} height={380} />
                            </Box>
                        </Paper>
                    </Box>

                    {/* Metrics */}
                    <GridLegacy container spacing={3} id={spot("metrics").id} sx={{ mb: 4, ...spot("metrics").sx }}>
                        <GridLegacy item xs={6} md={3}>
                            <Metric label="Elapsed" value={`${step.elapsedSec}s`} />
                        </GridLegacy>
                        <GridLegacy item xs={6} md={3}>
                            <Metric label="Subtasks complete" value={`${step.subtasksDone}/${TOTAL_SUBTASKS}`} />
                        </GridLegacy>
                        <GridLegacy item xs={6} md={3}>
                            <Metric label="Agents working" value={`${activeAgents}`} />
                        </GridLegacy>
                        <GridLegacy item xs={6} md={3}>
                            <Metric label="Review rejections" value={`${rejections}`} />
                        </GridLegacy>
                    </GridLegacy>

                    <GridLegacy container spacing={3}>
                        {/* Agent roster */}
                        <GridLegacy item xs={12} md={6}>
                            <Box {...spot("agents")}>
                            <Typography variant="h3" component="h2" sx={{ fontSize: "1.375rem", mb: 2, pt: 4, borderTop: 1, borderColor: "divider" }}>
                                Agents
                            </Typography>
                            <Stack spacing={2}>
                                {agents.map((agent) => {
                                    const chip = stateChip[step.states[agent.id]];
                                    return (
                                        <Paper
                                            key={agent.id}
                                            sx={{ p: 2, bgcolor: ds("surface"), border: `1px solid ${ds("border")}` }}
                                        >
                                            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 0.5 }}>
                                                <Typography variant="h3" sx={{ fontSize: "1.0625rem" }}>
                                                    {agent.name}
                                                </Typography>
                                                <Chip
                                                    label={chip.label}
                                                    size="small"
                                                    sx={{ backgroundColor: chip.bg, color: chip.fg, fontWeight: 600 }}
                                                />
                                            </Box>
                                            <Typography variant="body2" sx={{ color: ds("textMuted") }}>
                                                {agent.role}
                                            </Typography>
                                        </Paper>
                                    );
                                })}
                            </Stack>
                            </Box>
                        </GridLegacy>

                        {/* Activity log */}
                        <GridLegacy item xs={12} md={6}>
                            <Box {...spot("log")}>
                            <Typography variant="h3" component="h2" sx={{ fontSize: "1.375rem", mb: 2, pt: 4, borderTop: 1, borderColor: "divider" }}>
                                Orchestration log
                            </Typography>
                            <Paper
                                sx={{
                                    p: 2,
                                    maxHeight: 420,
                                    overflowY: "auto",
                                    bgcolor: ds("surface"),
                                    border: `1px solid ${ds("border")}`,
                                }}
                            >
                                <Stack spacing={1.5}>
                                    {logEntries.map((entry) => (
                                        <Box key={entry.key} sx={{ display: "flex", gap: 1.5, alignItems: "flex-start" }}>
                                            <Box
                                                sx={{
                                                    mt: "6px",
                                                    width: 8,
                                                    height: 8,
                                                    borderRadius: "50%",
                                                    flexShrink: 0,
                                                    backgroundColor: logColor[entry.level],
                                                }}
                                            />
                                            <Typography variant="body2" sx={{ color: ds("textMuted") }}>
                                                {entry.message}
                                            </Typography>
                                        </Box>
                                    ))}
                                </Stack>
                            </Paper>
                            </Box>
                        </GridLegacy>
                    </GridLegacy>

                    {/* Explanation */}
                    <Box sx={{ mt: 6 }}>
                        <Typography variant="h3" component="h2" sx={{ fontSize: "1.375rem", mb: 2, pt: 4, borderTop: 1, borderColor: "divider" }}>
                            What this pattern solves
                        </Typography>
                        <Typography variant="body1" sx={{ color: ds("textMuted"), mb: 2 }}>
                            Handing a whole feature to a single agent tends to fail quietly: the work is plausible but unverified.
                            Splitting the task changes that. A <strong>planner</strong> decomposes the request so independent work can run
                            in parallel, an <strong>explorer</strong> grounds the change in the real codebase before a line is written, and
                            a <strong>tester</strong> derives cases from the plan rather than from the implementation - so the tests
                            do not simply agree with whatever the implementer did.
                        </Typography>
                        <Typography variant="body1" sx={{ color: ds("textMuted"), mb: 2 }}>
                            The <strong>review gate</strong> is the part that matters most. Nothing merges until it passes, and a rejection
                            sends the work back with feedback attached rather than escalating to a human. In the run above, the first diff
                            is rejected for an unhandled null on an empty result set, the implementer patches it, the suite re-runs, and only
                            then does the change integrate. That loop is what makes the throughput trustworthy instead of merely fast.
                        </Typography>
                        <Paper sx={{ p: 2, bgcolor: ds("primarySoft"), border: `1px solid ${ds("border")}` }}>
                            <Typography variant="body2" sx={{ color: ds("textMuted") }}>
                                <strong>Note:</strong> this page runs a scripted simulation, not live model calls. The site is a static
                                export with no backend, so the timings and log lines are fixed in order to illustrate the orchestration
                                pattern. The workflow it depicts is the one used in real project work.
                            </Typography>
                        </Paper>
                    </Box>
                </PageContainer>
            </Box>
        </>
    );
}

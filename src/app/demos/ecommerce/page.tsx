"use client";
import { useMemo, useState } from "react";
import { DemoGuide, PageContainer, PageHeader, guideSpot, useStepPlayer } from "@/components/ui";
import {
    Box, Chip, Paper, Stack, Table, TableBody,
    TableCell, TableHead, TableRow, ToggleButton, ToggleButtonGroup, Typography,
} from "@mui/material";
import GridLegacy from "@mui/material/GridLegacy";
import { LockOutlined } from "@mui/icons-material";
import { ds } from "@/design/tokens";
import FunnelChart from "@/components/charts/FunnelChart";
import {
    roles, funnelStages, funnelRunScript, funnelGuide, campaignMix, incidents, REACH,
    type GuidePanel, type RoleId, type RoleMeta, type ThreadEvent, type ThreadOutcome, type IncidentKind,
} from "@/data/ecommerceFunnel";

const panelName: Record<GuidePanel, string> = {
    metrics: "the numbers",
    funnel: "the funnel",
    threads: "the comment threads",
    attribution: "Attribution",
    fulfilment: "Fulfilment",
    incidents: "Incidents handled",
    log: "the event log",
};

const outcomeChip: Record<ThreadOutcome, { label: string; bg: string }> = {
    pending: { label: "In queue", bg: ds("primary") },
    ordered: { label: "Ordered", bg: ds("success") },
    backorder: { label: "Backorder", bg: ds("warning") },
    deduped: { label: "Duplicate discarded", bg: ds("primarySoft") },
    "lost-window": { label: "Lost - window closed", bg: ds("danger") },
};

const logColor = {
    info: ds("textMuted"),
    warn: ds("warning"),
    error: ds("danger"),
    success: ds("success"),
} as const;

// Contact details are masked for every role that is not cleared to see them
const maskHandle = (handle: string) => {
    const [head] = handle.split(".");
    return `${head.slice(0, 1)}${"•".repeat(Math.max(3, head.length - 1))}`;
};

const Metric = ({ label, value, locked }: { label: string; value?: string; locked?: boolean }) => (
    <Paper
        sx={{
            p: 2,
            textAlign: "center",
            height: "100%",
            bgcolor: locked ? ds("primarySoft") : ds("surface"),
            border: `1px solid ${ds("border")}`,
            opacity: locked ? 0.75 : 1,
        }}
    >
        {locked ? (
            <>
                <LockOutlined sx={{ fontSize: 30, color: ds("textMuted"), mt: 0.5 }} />
                <Typography variant="body2" sx={{ color: ds("textMuted"), mt: 0.5 }}>
                    {label}
                </Typography>
                <Typography variant="caption" sx={{ color: ds("textMuted") }}>
                    Restricted for this role
                </Typography>
            </>
        ) : (
            <>
                <Typography variant="h4" sx={{ fontWeight: 700, fontFamily: "var(--font-space-grotesk), sans-serif", color: ds("text") }}>
                    {value}
                </Typography>
                <Typography variant="body2" sx={{ color: ds("textMuted") }}>
                    {label}
                </Typography>
            </>
        )}
    </Paper>
);

// Each role gets four tiles. Revenue stays in the layout even when restricted, so the
// permission boundary is visible rather than silently absent.
function metricsFor(role: RoleMeta, step: (typeof funnelRunScript)[number], myThreads: number) {
    const { counts, revenue } = step;
    const conversion = counts.comments > 0 ? ((counts.order / counts.comments) * 100).toFixed(1) : "0.0";
    const spend = campaignMix.reduce((t, c) => t + c.spend, 0);
    const cpo = counts.order > 0 ? Math.round(spend / counts.order) : 0;

    const revenueTile = role.canSeeRevenue
        ? { label: "Revenue", value: `฿${revenue.toLocaleString()}` }
        : { label: "Revenue", locked: true };

    switch (role.id) {
        case "owner":
            return [
                { label: "Comments", value: counts.comments.toLocaleString() },
                { label: "Orders", value: `${counts.order}` },
                revenueTile,
                { label: "Comment-to-order", value: `${conversion}%` },
            ];
        case "marketing":
            return [
                { label: "Comments", value: counts.comments.toLocaleString() },
                { label: "Orders", value: `${counts.order}` },
                revenueTile,
                { label: "Cost per order", value: `฿${cpo.toLocaleString()}` },
            ];
        case "warehouse":
            return [
                { label: "Orders to fulfil", value: `${counts.order}` },
                { label: "Shipped", value: `${counts.shipped}` },
                revenueTile,
                { label: "Pick queue", value: `${step.pickQueue}` },
            ];
        case "support":
            return [
                { label: "My threads", value: `${myThreads}` },
                { label: "DMs sent", value: `${counts.dm}` },
                revenueTile,
                { label: "Window at risk", value: `${step.windowAtRisk}` },
            ];
    }
}

export default function EcommerceFunnelDemo() {
    const player = useStepPlayer(funnelRunScript.length);
    const { stepIndex } = player;
    const [roleId, setRoleId] = useState<RoleId>("owner");
    const step = funnelRunScript[stepIndex];
    const role = roles.find((r) => r.id === roleId)!;
    const guide = funnelGuide[stepIndex];
    const spot = (panel: GuidePanel) => guideSpot(panel, guide.lookAt);
    const panelVisible = (panel: GuidePanel) =>
        panel === "attribution" ? role.canSeeCampaign : panel === "fulfilment" ? role.canSeeWarehouse : true;

    // Threads seen so far, filtered to the role's scope
    const threads = useMemo(() => {
        const all = funnelRunScript
            .slice(0, stepIndex + 1)
            .map((s) => s.thread)
            .filter((t): t is ThreadEvent => Boolean(t));
        return role.scope === "assigned" ? all.filter((t) => t.assignedToAgent) : all;
    }, [stepIndex, role.scope]);

    const seenIncidents = useMemo(() => {
        const kinds = new Set<IncidentKind>();
        funnelRunScript.slice(0, stepIndex + 1).forEach((s) => s.log.incident && kinds.add(s.log.incident));
        return kinds;
    }, [stepIndex]);

    const visibleStages = funnelStages.filter((s) => role.visibleStages.includes(s.id));
    const tiles = metricsFor(role, step, threads.length) ?? [];
    const logEntries = funnelRunScript
        .slice(0, stepIndex + 1)
        .map((s, i) => ({ ...s.log, clock: s.clock, key: i }))
        .reverse();

    return (
        <>
            <PageHeader back={{ href: "/demos", label: "All demos" }} eyebrow="Live demo · sample data" title="Social commerce funnel" intro="Comments on a campaign post converting into orders - and the same day seen through four different roles, each scoped to what it is allowed to see." />

            <Box sx={{ py: { xs: 10, md: 14 } }}>
                <PageContainer>
                    {/* Role switcher */}
                    <Paper sx={{ p: 3, mb: 4, bgcolor: ds("surface"), border: `1px solid ${ds("border")}` }}>
                        <Typography variant="overline" sx={{ color: ds("textMuted"), fontWeight: 700 }}>
                            Signed in as
                        </Typography>
                        <ToggleButtonGroup
                            value={roleId}
                            exclusive
                            onChange={(_, v) => v && setRoleId(v as RoleId)}
                            sx={{ display: "flex", flexWrap: "wrap", gap: 1, mt: 1, mb: 2 }}
                        >
                            {roles.map((r) => (
                                <ToggleButton key={r.id} value={r.id} sx={{ flex: "1 1 auto", border: `1px solid ${ds("border")} !important`, borderRadius: "4px !important" }}>
                                    {r.name}
                                </ToggleButton>
                            ))}
                        </ToggleButtonGroup>
                        <Typography variant="body2" sx={{ color: ds("textMuted") }}>
                            {role.summary}
                        </Typography>
                    </Paper>

                    <DemoGuide
                        player={player}
                        caption={guide}
                        panelLabel={panelName[guide.lookAt]}
                        hiddenNote={panelVisible(guide.lookAt) ? undefined : `${panelName[guide.lookAt]} is hidden for the ${role.name} role. Switch to Owner to see it.`}
                        playLabel="Play day"
                        replayLabel="Replay day"
                        clock={step.clock}
                        clockNote={`post reach ${REACH.toLocaleString()}`}
                    />

                    {/* Role-scoped metrics */}
                    <GridLegacy container spacing={3} id={spot("metrics").id} sx={{ mb: 4, ...spot("metrics").sx }}>
                        {tiles.map((t) => (
                            <GridLegacy item xs={6} md={3} key={t.label}>
                                <Metric {...t} />
                            </GridLegacy>
                        ))}
                    </GridLegacy>

                    {/* Funnel */}
                    <Box id={spot("funnel").id} sx={{ ...spot("funnel").sx, mb: 4 }}>
                    <Typography variant="h3" component="h2" sx={{ fontSize: "1.375rem", mb: 2, pt: 4, borderTop: 1, borderColor: "divider" }}>
                        Conversion funnel
                    </Typography>
                    <Typography variant="body2" sx={{ mb: 2, color: ds("textMuted") }}>
                        {role.visibleStages.length < funnelStages.length
                            ? `Scoped to ${role.visibleStages.length} of ${funnelStages.length} stages for the ${role.name} role.`
                            : "Full pipeline, from comment capture to courier handover."}
                    </Typography>
                    <Paper sx={{ p: 2, border: `1px solid ${ds("border")}`, bgcolor: ds("surface"), overflowX: "auto" }}>
                        <Box sx={{ minWidth: 900 }}>
                            <FunnelChart stages={visibleStages} counts={step.counts} width={900} />
                        </Box>
                    </Paper>
                    </Box>

                    <GridLegacy container spacing={4}>
                        {/* Thread stream */}
                        <GridLegacy item xs={12} md={6}>
                            <Box {...spot("threads")}>
                            <Typography variant="h3" component="h2" sx={{ fontSize: "1.375rem", mb: 2, pt: 4, borderTop: 1, borderColor: "divider" }}>
                                {role.scope === "assigned" ? "My assigned threads" : "Comment threads"}
                            </Typography>
                            <Stack spacing={2}>
                                {threads.length === 0 && (
                                    <Paper sx={{ p: 3, bgcolor: ds("primarySoft"), border: `1px solid ${ds("border")}` }}>
                                        <Typography variant="body2" sx={{ color: ds("textMuted") }}>
                                            No threads yet. Press Play day or Next to start.
                                        </Typography>
                                    </Paper>
                                )}
                                {threads.map((t, i) => (
                                    <Paper key={`${t.threadId}-${i}`} sx={{ p: 2, bgcolor: ds("surface"), border: `1px solid ${ds("border")}` }}>
                                        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1, gap: 1 }}>
                                            <Typography variant="subtitle2" sx={{ fontWeight: 700, color: ds("text") }}>
                                                {role.canSeeContact ? `@${t.handle}` : maskHandle(t.handle)}
                                                <Typography component="span" variant="caption" sx={{ color: ds("textMuted"), ml: 1 }}>
                                                    thread {t.threadId}
                                                </Typography>
                                            </Typography>
                                            <Chip label={outcomeChip[t.outcome].label} size="small" sx={{ backgroundColor: outcomeChip[t.outcome].bg, color: ds("onPrimary"), fontWeight: 600 }} />
                                        </Box>
                                        <Typography variant="body2" sx={{ color: ds("textMuted"), fontStyle: "italic", mb: 1 }}>
                                            &ldquo;{t.comment}&rdquo;
                                        </Typography>
                                        <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap", gap: 0.5 }}>
                                            <Chip label={`intent: ${t.intent}`} size="small" variant="outlined" sx={{ borderColor: ds("border"), color: ds("textMuted") }} />
                                            <Chip
                                                label={t.windowHoursLeft > 0 ? `window: ${t.windowHoursLeft}h left` : "window: closed"}
                                                size="small"
                                                variant="outlined"
                                                sx={{
                                                    borderColor: t.windowHoursLeft <= 1 ? ds("danger") : ds("border"),
                                                    color: t.windowHoursLeft <= 1 ? ds("danger") : ds("textMuted"),
                                                }}
                                            />
                                            {role.canSeeCampaign && (
                                                <Chip label={t.campaign} size="small" variant="outlined" sx={{ borderColor: ds("border"), color: ds("textMuted") }} />
                                            )}
                                        </Stack>
                                    </Paper>
                                ))}
                            </Stack>
                            </Box>
                        </GridLegacy>

                        {/* Right column: role-specific panel + log */}
                        <GridLegacy item xs={12} md={6}>
                            {role.canSeeCampaign && (
                                <Box id={spot("attribution").id} sx={{ ...spot("attribution").sx, mb: 4 }}>
                                    <Typography variant="h3" component="h2" sx={{ fontSize: "1.375rem", mb: 2, pt: 4, borderTop: 1, borderColor: "divider" }}>
                                        Attribution
                                    </Typography>
                                    <Paper sx={{ bgcolor: ds("surface"), border: `1px solid ${ds("border")}` }}>
                                        <Table size="small">
                                            <TableHead>
                                                <TableRow>
                                                    <TableCell>Campaign</TableCell>
                                                    <TableCell align="right">Orders</TableCell>
                                                    <TableCell align="right">Spend</TableCell>
                                                    <TableCell align="right">Cost / order</TableCell>
                                                </TableRow>
                                            </TableHead>
                                            <TableBody>
                                                {campaignMix.map((cm) => {
                                                    const orders = Math.round(step.counts.order * cm.share);
                                                    return (
                                                        <TableRow key={cm.name}>
                                                            <TableCell sx={{ color: ds("textMuted") }}>{cm.name}</TableCell>
                                                            <TableCell align="right">{orders}</TableCell>
                                                            <TableCell align="right">{cm.spend > 0 ? `฿${cm.spend.toLocaleString()}` : "-"}</TableCell>
                                                            <TableCell align="right">
                                                                {cm.spend > 0 && orders > 0 ? `฿${Math.round(cm.spend / orders).toLocaleString()}` : "-"}
                                                            </TableCell>
                                                        </TableRow>
                                                    );
                                                })}
                                            </TableBody>
                                        </Table>
                                    </Paper>
                                </Box>
                            )}

                            {role.canSeeWarehouse && (
                                <Box id={spot("fulfilment").id} sx={{ ...spot("fulfilment").sx, mb: 4 }}>
                                    <Typography variant="h3" component="h2" sx={{ fontSize: "1.375rem", mb: 2, pt: 4, borderTop: 1, borderColor: "divider" }}>
                                        Fulfilment
                                    </Typography>
                                    <Paper sx={{ p: 2, bgcolor: ds("surface"), border: `1px solid ${ds("border")}` }}>
                                        <Stack spacing={1}>
                                            <Typography variant="body2" sx={{ color: ds("textMuted") }}>
                                                SKU-2210 stock remaining: <strong>{step.stockRemaining}</strong>
                                                {step.stockRemaining === 0 && " - backorder capture active"}
                                            </Typography>
                                            <Typography variant="body2" sx={{ color: ds("textMuted") }}>
                                                Orders awaiting pick: <strong>{step.pickQueue}</strong>
                                            </Typography>
                                            <Typography variant="body2" sx={{ color: ds("textMuted") }}>
                                                Shipped today: <strong>{step.counts.shipped}</strong> of {step.counts.paid} paid
                                            </Typography>
                                        </Stack>
                                    </Paper>
                                </Box>
                            )}

                            <Box id={spot("incidents").id} sx={{ ...spot("incidents").sx, mb: 4 }}>
                            <Typography variant="h3" component="h2" sx={{ fontSize: "1.375rem", mb: 2, pt: 4, borderTop: 1, borderColor: "divider" }}>
                                Incidents handled
                            </Typography>
                            <Stack spacing={1.5}>
                                {incidents.map((inc) => {
                                    const hit = seenIncidents.has(inc.kind);
                                    return (
                                        <Paper
                                            key={inc.kind}
                                            sx={{
                                                p: 2,
                                                bgcolor: hit ? ds("primarySoft") : ds("surface"),
                                                border: `1px solid ${hit ? ds("warning") : ds("border")}`,
                                                opacity: hit ? 1 : 0.6,
                                            }}
                                        >
                                            <Typography variant="subtitle2" sx={{ fontWeight: 700, color: ds("text") }}>
                                                {inc.label}
                                            </Typography>
                                            <Typography variant="body2" sx={{ color: ds("textMuted") }}>
                                                {inc.handling}
                                            </Typography>
                                        </Paper>
                                    );
                                })}
                            </Stack>
                            </Box>

                            <Box {...spot("log")}>
                            <Typography variant="h3" component="h2" sx={{ fontSize: "1.375rem", mb: 2, pt: 4, borderTop: 1, borderColor: "divider" }}>
                                Event log
                            </Typography>
                            <Paper sx={{ p: 2, maxHeight: 300, overflowY: "auto", bgcolor: ds("surface"), border: `1px solid ${ds("border")}` }}>
                                <Stack spacing={1.5}>
                                    {logEntries.map((e) => (
                                        <Box key={e.key} sx={{ display: "flex", gap: 1.5, alignItems: "flex-start" }}>
                                            <Box sx={{ mt: "6px", width: 8, height: 8, borderRadius: "50%", flexShrink: 0, backgroundColor: logColor[e.level] }} />
                                            <Typography variant="body2" sx={{ color: ds("textMuted"), fontFamily: "monospace", flexShrink: 0 }}>
                                                {e.clock}
                                            </Typography>
                                            <Typography variant="body2" sx={{ color: ds("textMuted") }}>
                                                {e.message}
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
                            Why this funnel is different
                        </Typography>
                        <Typography variant="body1" sx={{ color: ds("textMuted"), mb: 2 }}>
                            A normal storefront funnel starts with a visit. This one starts with a <strong>comment</strong>, and that changes
                            the engineering. Intent has to be read out of ordinary language, a reply has to reach the customer through a
                            messaging platform with its own rules, and stock has to be reserved the moment a cart appears rather than at
                            checkout. Every stage above is a place where a sale can be lost for reasons that have nothing to do with the
                            customer changing their mind.
                        </Typography>
                        <Typography variant="body1" sx={{ color: ds("textMuted"), mb: 2 }}>
                            The hardest of those is the <strong>24-hour messaging window</strong>. Facebook only permits a reply within 24
                            hours of the customer&apos;s last interaction, so a high-intent lead picked up too late is simply unreachable - no
                            retry, no workaround. The queue here is sorted by <strong>window expiry rather than arrival time</strong>, which is
                            why thread 4396 converts with 47 minutes to spare while thread 4102 is recorded as lost. Making that loss
                            visible matters more than hiding it: you cannot manage a leak you do not measure.
                        </Typography>
                        <Typography variant="body1" sx={{ color: ds("textMuted"), mb: 2 }}>
                            The role switcher is the other half. The same day&apos;s data serves four audiences with genuinely different
                            needs, and the boundaries are enforced rather than cosmetic: warehouse staff get the pick queue but not
                            revenue, marketing gets attribution but not customer handles, and a support agent sees only their own threads.
                            Revenue stays in the layout as a <strong>locked tile</strong> so the permission boundary is something you can see
                            instead of something you have to trust.
                        </Typography>
                        <Paper sx={{ p: 2, bgcolor: ds("primarySoft"), border: `1px solid ${ds("border")}` }}>
                            <Typography variant="body2" sx={{ color: ds("textMuted") }}>
                                <strong>Note:</strong> this page replays a representative trading day on a fixed script - the site is a
                                static export with no backend, and the handles, volumes, campaigns, and SKU are invented and
                                client-agnostic. The funnel stages, failure modes, and permission model reflect production systems built
                                with the Facebook Graph API, Laravel, and .NET.
                            </Typography>
                        </Paper>
                    </Box>
                </PageContainer>
            </Box>
        </>
    );
}

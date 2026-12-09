"use client";
import { Box, Button, LinearProgress, Paper, Stack, Typography } from "@mui/material";
import { Pause, PlayArrow, Replay, SkipNext, SkipPrevious } from "@mui/icons-material";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { layout } from "@/design/tokens";

const mono = "var(--font-jetbrains-mono), monospace";

/** Default time per step while playing: long enough to read a caption. */
export const GUIDE_STEP_MS = 5000;

/** Room for the sticky guide bar on desktop, so a panel scrolled into view isn't hidden under it. */
const PANEL_SCROLL_MARGIN = { md: "320px" };

/** One caption per step of a scripted demo. */
export interface DemoCaption<Panel extends string = string> {
  /** Short headline: what is happening right now */
  title: string;
  /** One or two plain-language sentences for a non-technical visitor */
  text: string;
  /** Which panel on the page to look at for this step */
  lookAt: Panel;
}

/** Play / pause / back / next / reset over a fixed number of steps. */
export function useStepPlayer(length: number, stepMs = GUIDE_STEP_MS) {
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const lastIndex = length - 1;
  const atEnd = stepIndex >= lastIndex;

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setStepIndex((i) => {
        if (i >= lastIndex) {
          setPlaying(false);
          return i;
        }
        return i + 1;
      });
    }, stepMs);
    return () => clearInterval(id);
  }, [playing, lastIndex, stepMs]);

  const reset = useCallback(() => {
    setPlaying(false);
    setStepIndex(0);
  }, []);

  return {
    stepIndex,
    playing,
    atEnd,
    total: length,
    progress: lastIndex > 0 ? (stepIndex / lastIndex) * 100 : 100,
    toggle: () => (atEnd ? reset() : setPlaying((p) => !p)),
    back: () => {
      setPlaying(false);
      setStepIndex((i) => Math.max(i - 1, 0));
    },
    next: () => {
      setPlaying(false);
      setStepIndex((i) => Math.min(i + 1, lastIndex));
    },
    reset,
  };
}

export type StepPlayer = ReturnType<typeof useStepPlayer>;

/** Id of a panel the guide can point at. */
export const guidePanelId = (panel: string) => `guide-panel-${panel}`;

/** Props for a panel wrapper: id for "Look at" and an outline while the caption points at it. */
export function guideSpot(panel: string, current: string) {
  return {
    id: guidePanelId(panel),
    sx: {
      scrollMarginTop: PANEL_SCROLL_MARGIN,
      borderRadius: "4px",
      outline: "2px solid",
      outlineOffset: 10,
      outlineColor: panel === current ? "secondary.main" : "transparent",
      transition: "outline-color .3s",
    },
  };
}

/**
 * Controls + caption for a scripted demo. Sticky under the nav on desktop, so the
 * explanation stays beside whatever panel the visitor is looking at.
 */
export function DemoGuide({
  player,
  caption,
  panelLabel,
  hiddenNote,
  playLabel = "Play",
  replayLabel = "Play again",
  clock,
  clockNote,
  extra,
}: {
  player: StepPlayer;
  caption: DemoCaption;
  /** Name of the panel the caption points at, e.g. "the event log" */
  panelLabel: string;
  /** Shown instead of the "Look at" link when that panel is hidden (e.g. for the current role) */
  hiddenNote?: string;
  playLabel?: string;
  replayLabel?: string;
  clock?: string;
  clockNote?: string;
  /** Legend or stage chips shown at the right of the controls */
  extra?: ReactNode;
}) {
  const { stepIndex, playing, atEnd, total, progress, toggle, back, next, reset } = player;
  const lookAt = () => document.getElementById(guidePanelId(caption.lookAt))?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <Paper
      sx={{
        position: { xs: "static", md: "sticky" },
        top: { md: layout.navHeight },
        zIndex: 5,
        p: 3,
        mb: 4,
        bgcolor: "background.paper",
        border: 1,
        borderColor: "divider",
        borderTop: 3,
        borderTopColor: "secondary.main",
      }}
    >
      <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} alignItems={{ xs: "stretch", sm: "center" }} sx={{ mb: 2 }}>
        <Button variant="contained" startIcon={playing ? <Pause /> : <PlayArrow />} onClick={toggle}>
          {playing ? "Pause" : atEnd ? replayLabel : stepIndex === 0 ? playLabel : "Resume"}
        </Button>
        <Button variant="outlined" startIcon={<SkipPrevious />} disabled={stepIndex === 0} onClick={back}>
          Back
        </Button>
        <Button variant="outlined" startIcon={<SkipNext />} disabled={atEnd} onClick={next}>
          Next
        </Button>
        <Button variant="text" startIcon={<Replay />} disabled={stepIndex === 0} onClick={reset}>
          Reset
        </Button>
        <Box sx={{ flexGrow: 1 }} />
        {extra}
        {clock && (
          <Stack direction="row" spacing={2} alignItems="baseline">
            <Typography sx={{ fontFamily: mono, fontWeight: 700, fontSize: "1.5rem" }}>{clock}</Typography>
            {clockNote && <Typography variant="body2" sx={{ color: "text.secondary" }}>{clockNote}</Typography>}
          </Stack>
        )}
      </Stack>
      <LinearProgress variant="determinate" value={progress} sx={{ height: 4, mb: 2.5 }} />

      <Box aria-live="polite">
        <Typography sx={{ fontFamily: mono, fontSize: "0.75rem", color: "secondary.main", mb: 0.5 }}>
          Step {stepIndex + 1} of {total}
        </Typography>
        <Typography variant="h3" component="p" sx={{ fontSize: "1.25rem", fontWeight: 700, mb: 0.75 }}>
          {caption.title}
        </Typography>
        <Typography variant="body2" sx={{ color: "text.secondary", maxWidth: 760, mb: 1.5 }}>
          {caption.text}
        </Typography>
        {hiddenNote ? (
          <Typography variant="body2" sx={{ color: "text.secondary", fontStyle: "italic" }}>
            {hiddenNote}
          </Typography>
        ) : (
          <Box
            component="button"
            type="button"
            onClick={lookAt}
            sx={{ p: 0, border: 0, background: "none", cursor: "pointer", color: "secondary.main", font: "600 0.875rem var(--font-inter), sans-serif", textDecoration: "underline", textUnderlineOffset: 3 }}
          >
            Look at {panelLabel} ↓
          </Box>
        )}
        {stepIndex === 0 && !playing && (
          <Typography variant="body2" sx={{ color: "text.secondary", mt: 1.5 }}>
            Press <strong>{playLabel}</strong> to watch it run, or use <strong>Next</strong> to go one step at a time.
          </Typography>
        )}
      </Box>
    </Paper>
  );
}

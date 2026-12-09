"use client";
import { Box, Typography } from "@mui/material";
import { useState } from "react";
import { ds, radius } from "@/design/tokens";
import { Button } from "./patterns";

const mono = "var(--font-jetbrains-mono), monospace";
const STEPS = ["Comment", "Code detected", "Order created", "Reply sent"];
/** Keeps the step name for screen readers on phones, where it is hidden visually. */
const visuallyHiddenOnXs = {
  display: { xs: "inline", sm: "none" },
  position: "absolute",
  width: "1px",
  height: "1px",
  overflow: "hidden",
  clip: "rect(0 0 0 0)",
  whiteSpace: "nowrap",
} as const;

/** Home hero: the comment-to-order flow, one step per click. Sample data only. */
export default function HeroDemo() {
  const [step, setStep] = useState(STEPS.length);
  const next = () => setStep((s) => (s >= STEPS.length ? 1 : s + 1));
  return (
    <Box sx={{ bgcolor: "background.paper", border: 1, borderColor: ds("ink"), borderRadius: `${radius.lg}px`, boxShadow: ds("shadow"), overflow: "hidden", mr: "8px", mb: "8px" }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 2, px: 4, py: 2.5, borderBottom: 1, borderColor: ds("ink"), fontFamily: mono, fontSize: "0.8125rem", color: "text.secondary" }}>
        <span>live demo · comment → order</span>
        <Box component="span" sx={{ color: "secondary.main" }}>
          ● sample run
        </Box>
      </Box>
      <Box component="ol" aria-label="Demo progress" sx={{ listStyle: "none", m: 0, px: 5, py: 3.5, position: "relative", display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: 2, borderBottom: 1, borderColor: "divider" }}>
        {STEPS.map((label, i) => (
          <Box component="li" key={label} aria-current={i === step - 1 ? "step" : undefined} sx={{ display: "flex", flexDirection: "column", gap: 1.5, fontSize: "0.8125rem", fontWeight: 600, color: i < step ? "text.primary" : "text.secondary" }}>
            <Box sx={{ height: 3, bgcolor: i < step ? "secondary.main" : "divider" }} />
            <span>
              {i + 1}
              {/* Small screens show the number only; the current step's name sits under the bar. */}
              <Box component="span" sx={{ display: { xs: "none", sm: "inline" } }}> · {label}</Box>
              <Box component="span" sx={visuallyHiddenOnXs}> {label}</Box>
            </span>
          </Box>
        ))}
      </Box>
      <Box aria-hidden sx={{ display: { xs: "block", sm: "none" }, px: 5, pt: 2.5, fontFamily: mono, fontSize: "0.8125rem", color: "text.primary" }}>
        Step {step} of {STEPS.length} · {STEPS[step - 1]}
      </Box>
      <Box aria-live="polite" sx={{ p: 5, display: "flex", flexDirection: "column", gap: 3, minHeight: 236, boxSizing: "border-box", fontSize: "0.9375rem" }}>
        {step >= 1 && (
          <Box sx={{ px: 3.5, py: 2.5, borderRadius: `${radius.md}px`, maxWidth: { xs: "92%", sm: "80%" }, bgcolor: ds("surfaceAlt") }}>
            <Typography component="b" sx={{ display: "block", fontSize: "0.8125rem", fontWeight: 700, color: "text.secondary" }}>
              Customer · comment on a Live
            </Typography>
            สนใจ A12 x2 สีชมพู
          </Box>
        )}
        {step >= 2 && <Box sx={{ fontFamily: mono, fontSize: "0.8125rem", color: "secondary.main" }}>↓ detected: code A12 · qty 2 · variant pink</Box>}
        {step >= 3 && (
          <Box sx={{ display: "flex", justifyContent: "space-between", px: 3.5, py: 3, border: 1, borderLeft: 4, borderColor: "primary.main", fontWeight: 600 }}>
            <span>Order #1042 created</span>
            <Box component="span" sx={{ color: "success.main" }}>
              ✓
            </Box>
          </Box>
        )}
        {step >= 4 && (
          <Box sx={{ px: 3.5, py: 2.5, borderRadius: `${radius.md}px`, maxWidth: { xs: "92%", sm: "80%" }, alignSelf: "flex-end", bgcolor: ds("primarySoft") }}>
            <Typography component="b" sx={{ display: "block", fontSize: "0.8125rem", fontWeight: 700, color: "text.secondary" }}>
              Auto reply
            </Typography>
            Thanks! Your order summary was sent to your inbox.
          </Box>
        )}
      </Box>
      <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 3, px: 5, pt: 3, pb: 4, borderTop: 1, borderColor: "divider" }}>
        <Typography sx={{ fontSize: "0.8125rem", color: "text.secondary" }}>Sample data · Facebook, TikTok Shop, LINE</Typography>
        <Button size="small" onClick={next}>
          {step >= STEPS.length ? "Replay demo" : "Next step →"}
        </Button>
      </Box>
    </Box>
  );
}

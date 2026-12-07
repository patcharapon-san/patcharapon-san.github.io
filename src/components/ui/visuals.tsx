import { Box, Typography } from "@mui/material";
import { Fragment } from "react";
import { ds, radius } from "@/design/tokens";

const mono = "var(--font-jetbrains-mono), monospace";

/** Small top-to-bottom diagram for project cards. One node is highlighted. */
export function FlowDiagram({ nodes, highlight, label }: { nodes: string[]; highlight?: number; label: string }) {
  return (
    <Box role="img" aria-label={`Diagram: ${label}`} sx={{ width: "100%", p: 4, display: "flex", flexDirection: "column", alignItems: "center", gap: 1.5 }}>
      {nodes.map((n, i) => (
        <Fragment key={n}>
          {i > 0 && (
            <Box aria-hidden sx={{ fontFamily: mono, fontSize: "0.75rem", lineHeight: 1, color: "secondary.main" }}>
              ↓
            </Box>
          )}
          <Box
            sx={{
              px: 3,
              py: 1.5,
              borderRadius: "4px",
              fontSize: "0.75rem",
              fontWeight: 600,
              textAlign: "center",
              fontFamily: "var(--font-inter), sans-serif",
              ...(i === highlight
                ? { bgcolor: "primary.main", color: "primary.contrastText", border: 1, borderColor: "primary.main" }
                : { bgcolor: "background.paper", color: "text.primary", border: 1, borderColor: "divider" }),
            }}
          >
            {n}
          </Box>
        </Fragment>
      ))}
    </Box>
  );
}

/** Left-to-right pipeline for case studies. Wraps on narrow screens. */
export function PipelineDiagram({ nodes, note, label }: { nodes: { title: string; text: string; key?: boolean }[]; note?: string; label: string }) {
  return (
    <Box
      role="img"
      aria-label={`Diagram: ${label}`}
      sx={{ display: "flex", flexDirection: "column", gap: 3.5, p: 6, borderRadius: `${radius.lg}px`, bgcolor: "background.paper", border: 1, borderColor: "divider" }}
    >
      <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", gap: 2.5 }}>
        {nodes.map((n, i) => (
          <Fragment key={n.title}>
            {i > 0 && (
              <Box aria-hidden sx={{ display: "grid", placeItems: "center", color: "secondary.main", fontFamily: mono, fontSize: "1.125rem" }}>
                →
              </Box>
            )}
            <Box
              sx={{
                flex: "1 1 150px",
                minWidth: 0,
                p: 3.5,
                borderRadius: `${radius.md}px`,
                border: 1,
                ...(n.key
                  ? { bgcolor: "primary.main", color: "primary.contrastText", borderColor: "primary.main" }
                  : { bgcolor: ds("surfaceAlt"), borderColor: "divider" }),
              }}
            >
              <Typography sx={{ fontWeight: 700, fontSize: "0.9375rem" }}>{n.title}</Typography>
              <Typography sx={{ fontSize: "0.8125rem", opacity: 0.85 }}>{n.text}</Typography>
            </Box>
          </Fragment>
        ))}
      </Box>
      <Typography sx={{ fontFamily: mono, fontSize: "0.75rem", color: "text.secondary", textAlign: "center" }}>
        ↑ every stage logs with a shared correlation ID ↑
      </Typography>
      {note && (
        <Box sx={{ p: 3.5, borderRadius: `${radius.md}px`, border: "1px dashed", borderColor: "primary.main", fontSize: "0.875rem" }}>
          <b>Monitoring:</b> {note}
        </Box>
      )}
    </Box>
  );
}

/** Ruled grid of industries. An optional last tile links onward (e.g. "Your industry next"). */
export function IndustryTiles({ items, open }: { items: readonly string[]; open?: { label: string; text: string; href: string } }) {
  const cell = { borderRight: 1, borderBottom: 1, borderColor: "divider", p: 4.5, display: "flex", flexDirection: "column", gap: 1.5 } as const;
  const name = { fontFamily: "var(--font-space-grotesk), sans-serif", fontWeight: 600, fontSize: "1.0625rem", lineHeight: 1.25 } as const;
  return (
    <Box
      component="ul"
      sx={{ listStyle: "none", m: 0, p: 0, display: "grid", gridTemplateColumns: { xs: "repeat(2, 1fr)", sm: "repeat(3, 1fr)", md: "repeat(5, 1fr)" }, borderTop: 1, borderLeft: 1, borderColor: "divider" }}
    >
      {items.map((n, i) => (
        <Box component="li" key={n} sx={{ ...cell, bgcolor: "background.paper" }}>
          <Typography sx={{ fontFamily: mono, fontSize: "0.75rem", color: "secondary.main" }}>{String(i + 1).padStart(2, "0")}</Typography>
          <Typography sx={name}>{n}</Typography>
        </Box>
      ))}
      {open && (
        <Box component="li" sx={{ ...cell, p: 0 }}>
          <Box
            component="a"
            href={open.href}
            sx={{ flex: 1, display: "flex", flexDirection: "column", gap: 1.5, p: 4.5, color: "inherit", textDecoration: "none", outline: "1px dashed", outlineColor: "secondary.main", outlineOffset: -8, "&:hover .arrow": { transform: "translateX(4px)" } }}
          >
            <Typography sx={{ fontFamily: mono, fontSize: "0.75rem", color: "secondary.main" }}>+</Typography>
            <Typography sx={name}>
              {open.label}{" "}
              <Box component="span" className="arrow" sx={{ display: "inline-block", color: "secondary.main", transition: "transform .15s" }}>
                →
              </Box>
            </Typography>
            <Typography sx={{ fontSize: "0.8125rem", color: "text.secondary", lineHeight: 1.45 }}>{open.text}</Typography>
          </Box>
        </Box>
      )}
    </Box>
  );
}

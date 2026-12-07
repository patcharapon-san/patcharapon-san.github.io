"use client";
import { Box, Typography } from "@mui/material";
import { useState } from "react";
import { ds, radius } from "@/design/tokens";
import type { DemoItem } from "@/data/demos";
import { ArrowLink, TagList } from "./content";
import { Button } from "./patterns";

const mono = "var(--font-jetbrains-mono), monospace";

/** Demo card: a light preview that loads on click, plus a link to the full demo page. */
export default function DemoCard({ demo, headingLevel = "h2" }: { demo: DemoItem; headingLevel?: "h2" | "h3" }) {
  const [open, setOpen] = useState(false);
  return (
    <Box
      component="article"
      sx={{ bgcolor: "background.paper", border: 1, borderColor: ds("ink"), borderRadius: `${radius.lg}px`, overflow: "hidden", display: "flex", flexDirection: "column", boxShadow: ds("shadowSm") }}
    >
      <Box sx={{ px: 4, py: 2.5, borderBottom: 1, borderColor: ds("ink"), fontFamily: mono, fontSize: "0.75rem", color: "text.secondary" }}>
        demo · {demo.name.toLowerCase()}
      </Box>
      <Box sx={{ minHeight: 220, background: ds("thumbBg"), display: "grid", placeItems: "center", p: 5, boxSizing: "border-box" }}>
        {open ? (
          <Box sx={{ width: "100%", display: "flex", flexDirection: "column", gap: 2 }}>
            {demo.preview.map((r) => (
              <Box key={r.label} sx={{ display: "flex", justifyContent: "space-between", gap: 3, px: 3, py: 2.5, borderRadius: `${radius.md}px`, bgcolor: "background.paper", border: 1, borderColor: "divider", fontSize: "0.8125rem" }}>
                <span>{r.label}</span>
                <Box component="span" sx={{ fontFamily: mono, color: "secondary.main" }}>
                  {r.value}
                </Box>
              </Box>
            ))}
            <Typography sx={{ fontFamily: mono, fontSize: "0.6875rem", color: "text.secondary", textAlign: "center" }}>Preview · sample data</Typography>
          </Box>
        ) : (
          <Button onClick={() => setOpen(true)}>Load preview</Button>
        )}
      </Box>
      <Box sx={{ p: 5.5, display: "flex", flexDirection: "column", gap: 2, flex: 1 }}>
        <Typography variant="h3" component={headingLevel} sx={{ fontSize: "1.375rem" }}>
          {demo.name}
        </Typography>
        <Typography sx={{ color: "text.secondary", fontSize: "0.9375rem" }}>{demo.card}</Typography>
        <Box sx={{ mt: "auto", pt: 2, display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 3 }}>
          <TagList items={demo.tags} tone="outline" />
          <ArrowLink href={`/demos/${demo.slug}`}>Open demo</ArrowLink>
        </Box>
      </Box>
    </Box>
  );
}

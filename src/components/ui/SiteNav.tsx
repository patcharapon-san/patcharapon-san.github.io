"use client";
import { Box } from "@mui/material";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { layout } from "@/design/tokens";
import { navLinks } from "@/data/site";
import { Button, ThemeToggle } from "./patterns";

/** Site header: logo, main links, light/dark switch and "Start a project". */
export default function SiteNav() {
  const pathname = usePathname() ?? "/";
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  return (
    <Box
      component="header"
      sx={{
        position: { xs: "static", md: "sticky" },
        top: 0,
        zIndex: 10,
        borderBottom: 1,
        borderColor: "divider",
        bgcolor: "background.default",
        backdropFilter: "blur(8px)",
      }}
    >
      <Box
        sx={{
          maxWidth: layout.containerMax,
          mx: "auto",
          px: `${layout.gutter}px`,
          py: 2,
          minHeight: layout.navHeight,
          boxSizing: "border-box",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          columnGap: { xs: 2, md: 8 },
          rowGap: 1,
        }}
      >
        <Box
          component={Link}
          href="/"
          sx={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontWeight: 700, fontSize: { xs: "1.125rem", sm: "1.3125rem" }, color: "text.primary", textDecoration: "none" }}
        >
          Patcharapon<Box component="span" sx={{ color: "secondary.main" }}>.</Box>
        </Box>
        <Box
          component="nav"
          aria-label="Main"
          sx={{ display: "flex", flexWrap: "wrap", columnGap: 6, ml: { xs: 0, md: "auto" }, order: { xs: 3, md: 0 }, width: { xs: "100%", md: "auto" }, fontSize: "0.9375rem" }}
        >
          {navLinks.map((l) => {
            const active = isActive(l.href);
            return (
              <Box
                key={l.href}
                component={Link}
                href={l.href}
                aria-current={active ? "page" : undefined}
                sx={{
                  py: 2.5,
                  color: active ? "text.primary" : "text.secondary",
                  fontWeight: active ? 600 : 400,
                  textDecoration: "none",
                  borderBottom: 2,
                  borderColor: active ? "primary.main" : "transparent",
                  "&:hover": { color: "text.primary" },
                }}
              >
                {l.label}
              </Box>
            );
          })}
        </Box>
        <Box sx={{ ml: { xs: "auto", md: 0 } }}>
          <ThemeToggle />
        </Box>
        <Button href="/contact" size="small">
          Start a project
        </Button>
      </Box>
    </Box>
  );
}

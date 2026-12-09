"use client";
import { Box, Collapse, IconButton } from "@mui/material";
import { CloseOutlined, MenuOutlined } from "@mui/icons-material";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { layout } from "@/design/tokens";
import { navLinks } from "@/data/site";
import { Button, ThemeToggle } from "./patterns";

/**
 * Site header: logo, main links, light/dark switch and "Start a project".
 * Below md the links and the call to action fold into a menu, so the header stays one row.
 */
export default function SiteNav() {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  // Close the mobile menu after navigating.
  useEffect(() => setOpen(false), [pathname]);

  const links = (mobile: boolean) =>
    navLinks.map((l) => {
      const active = isActive(l.href);
      return (
        <Box
          key={l.href}
          component={Link}
          href={l.href}
          aria-current={active ? "page" : undefined}
          sx={{
            display: "flex",
            alignItems: "center",
            minHeight: 44,
            py: mobile ? 1 : 2.5,
            color: active ? "text.primary" : "text.secondary",
            fontWeight: active ? 600 : 400,
            fontSize: mobile ? "1.0625rem" : "0.9375rem",
            textDecoration: "none",
            borderBottom: mobile ? 1 : 2,
            borderColor: mobile ? "divider" : active ? "primary.main" : "transparent",
            "&:hover": { color: "text.primary" },
          }}
        >
          {l.label}
        </Box>
      );
    });

  return (
    <Box
      component="header"
      sx={{
        position: "sticky",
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
          py: { xs: 1, md: 2 },
          minHeight: { xs: 56, md: layout.navHeight },
          boxSizing: "border-box",
          display: "flex",
          alignItems: "center",
          columnGap: { xs: 1, md: 8 },
        }}
      >
        <Box
          component={Link}
          href="/"
          sx={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontWeight: 700, fontSize: { xs: "1.125rem", sm: "1.3125rem" }, color: "text.primary", textDecoration: "none", mr: "auto" }}
        >
          Patcharapon<Box component="span" sx={{ color: "secondary.main" }}>.</Box>
        </Box>
        <Box component="nav" aria-label="Main" sx={{ display: { xs: "none", md: "flex" }, columnGap: 6 }}>
          {links(false)}
        </Box>
        <ThemeToggle />
        <Box sx={{ display: { xs: "none", md: "block" } }}>
          <Button href="/contact" size="small">
            Start a project
          </Button>
        </Box>
        <IconButton
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
          sx={{ display: { xs: "inline-flex", md: "none" }, color: "text.primary", width: 44, height: 44 }}
        >
          {open ? <CloseOutlined /> : <MenuOutlined />}
        </IconButton>
      </Box>
      <Collapse in={open} sx={{ display: { md: "none" } }} unmountOnExit>
        <Box
          component="nav"
          id="mobile-menu"
          aria-label="Main"
          sx={{ px: `${layout.gutter}px`, pb: 4, display: "flex", flexDirection: "column" }}
        >
          {links(true)}
          <Box sx={{ mt: 4 }}>
            <Button href="/contact">
              Start a project
            </Button>
          </Box>
        </Box>
      </Collapse>
    </Box>
  );
}

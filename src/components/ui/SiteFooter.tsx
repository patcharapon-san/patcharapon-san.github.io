"use client";
import { Box, Typography } from "@mui/material";
import { usePathname } from "next/navigation";
import { layout } from "@/design/tokens";
import { PUBLIC_EMAIL } from "@/config/contact";
import { SITE_NAME, socialLinks } from "@/data/site";
import { Section } from "./layout";
import { Button } from "./patterns";

/** Footer links: at least 44 px tall so they are easy to tap. */
const footerLink = { display: "inline-flex", alignItems: "center", minHeight: 44, color: "inherit" } as const;

/**
 * Closing call to action + footer, on every page.
 * The call to action is hidden on /contact, where the form already is.
 */
export default function SiteFooter() {
  const pathname = usePathname() ?? "/";
  const showCta = !pathname.startsWith("/contact");
  return (
    <>
      {showCta && (
        <Section tone="cta" title="Have a problem worth solving?" intro="Tell me about it. The form comes straight to my inbox.">
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 3, justifyContent: "center", mt: -4 }}>
            <Button href="/contact" size="large">
              Start a project
            </Button>
            <Box
              component="a"
              href={`mailto:${PUBLIC_EMAIL}`}
              sx={{ display: "inline-flex", alignItems: "center", minHeight: 48, px: 5, borderRadius: "6px", border: "1px solid rgba(255,255,255,0.3)", color: "inherit", fontWeight: 600, textDecoration: "none" }}
            >
              {PUBLIC_EMAIL}
            </Box>
          </Box>
        </Section>
      )}
      <Box component="footer" sx={{ borderTop: 1, borderColor: "divider", py: 7 }}>
        <Box
          sx={{
            maxWidth: layout.containerMax,
            mx: "auto",
            px: `${layout.gutter}px`,
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 2,
            color: "text.secondary",
            fontSize: "0.875rem",
          }}
        >
          <Typography component="span" sx={{ fontSize: "inherit" }}>
            © {new Date().getFullYear()} {SITE_NAME}
          </Typography>
          <Box component="span" sx={{ display: "flex", gap: 3 }}>
            {socialLinks.map((l) => (
              <Box key={l.href} component="a" href={l.href} target="_blank" rel="noopener noreferrer" sx={footerLink}>
                {l.label}
              </Box>
            ))}
            <Box component="a" href={`mailto:${PUBLIC_EMAIL}`} sx={footerLink}>
              Email
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
}

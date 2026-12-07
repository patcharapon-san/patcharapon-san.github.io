import type { Metadata } from "next";
import { Box, Typography } from "@mui/material";
import { ContactForm, PageContainer } from "@/components/ui";
import { ds, radius } from "@/design/tokens";
import { PUBLIC_EMAIL } from "@/config/contact";
import { contactSteps } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact · Patcharapon Sangsatra",
  description: "Tell me about your project. The form comes straight to my inbox.",
};

export default function ContactPage() {
  return (
    <Box component="section" sx={{ background: ds("heroBg"), py: { xs: 12, md: 16 } }}>
      <PageContainer sx={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: 12 }}>
        <Box sx={{ flex: "1 1 340px", minWidth: 0, display: "flex", flexDirection: "column", gap: 4 }}>
          <Typography variant="overline" component="p" sx={{ color: "secondary.main" }}>
            Contact
          </Typography>
          <Typography variant="h1">Tell me about your project</Typography>
          <Typography sx={{ fontSize: "1.1875rem", color: "text.secondary" }}>The form comes straight to my inbox, and my reply goes straight to you.</Typography>
          <Box component="ol" sx={{ listStyle: "none", m: 0, mt: 2, p: 0, borderTop: 1, borderColor: "divider" }}>
            {contactSteps.map((s, i) => (
              <Box component="li" key={s} sx={{ display: "flex", gap: 3.5, py: 3.5, borderBottom: 1, borderColor: "divider" }}>
                <Typography component="span" sx={{ fontFamily: "var(--font-jetbrains-mono), monospace", fontSize: "0.8125rem", color: "secondary.main" }}>
                  {String(i + 1).padStart(2, "0")}
                </Typography>
                <Typography component="span" sx={{ fontSize: "0.9375rem" }}>
                  {s}
                </Typography>
              </Box>
            ))}
          </Box>
          <Typography sx={{ fontSize: "0.9375rem", color: "text.secondary" }}>
            Prefer email?{" "}
            <Box component="a" href={`mailto:${PUBLIC_EMAIL}`} sx={{ color: "primary.main", fontWeight: 600 }}>
              {PUBLIC_EMAIL}
            </Box>
          </Typography>
        </Box>
        <Box sx={{ flex: "1.3 1 460px", minWidth: 0, bgcolor: "background.paper", border: 1, borderColor: ds("ink"), borderRadius: `${radius.lg}px`, p: { xs: 5, sm: 7 }, boxShadow: ds("shadow"), mr: "8px", mb: "8px" }}>
          <ContactForm />
        </Box>
      </PageContainer>
    </Box>
  );
}

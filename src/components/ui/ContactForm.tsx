"use client";
import { Box, MenuItem, Typography } from "@mui/material";
import Script from "next/script";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { CONTACT_ENDPOINT, PUBLIC_EMAIL, TURNSTILE_SITE_KEY } from "@/config/contact";
import { ds, radius } from "@/design/tokens";
import { Button, FormField } from "./patterns";

type TurnstileApi = {
  render: (el: HTMLElement, opts: { sitekey: string; callback: (token: string) => void; "expired-callback": () => void }) => string;
  reset: (id?: string) => void;
};
declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

/** Matches PROJECT_TYPES in workers/contact/src/index.ts. */
const PROJECT_TYPES = [
  { value: "consulting", label: "Consulting" },
  { value: "build", label: "Build" },
  { value: "audit-devops", label: "Audit & DevOps" },
  { value: "other", label: "Other" },
] as const;

const TIMELINES = ["Not sure yet", "As soon as possible", "In 1–3 months", "Later this year"];

type Status = "idle" | "sending" | "sent" | "error";

/** Project enquiry form. Posts to the contact Worker, which sends the email through Resend. */
export default function ContactForm() {
  const [projectType, setProjectType] = useState<(typeof PROJECT_TYPES)[number]["value"]>("build");
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [token, setToken] = useState("");
  // Keep the button disabled until React has hydrated, so an early click can never
  // fall back to a native GET submit that would put the visitor's details in the URL.
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const widget = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | undefined>(undefined);

  const renderTurnstile = useCallback(() => {
    if (!window.turnstile || !widget.current || widgetId.current) return;
    widgetId.current = window.turnstile.render(widget.current, {
      sitekey: TURNSTILE_SITE_KEY,
      callback: setToken,
      "expired-callback": () => setToken(""),
    });
  }, []);

  useEffect(() => {
    if (status === "idle") renderTurnstile();
  }, [status, renderTurnstile]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const data = {
      name: String(f.get("name") ?? "").trim(),
      email: String(f.get("email") ?? "").trim(),
      message: String(f.get("message") ?? "").trim(),
      timeline: String(f.get("timeline") ?? "").trim(),
      website: String(f.get("website") ?? ""),
      projectType,
      turnstileToken: token,
    };
    const next: Record<string, string> = {};
    if (!data.name) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) next.email = "Please enter a valid email address.";
    if (data.message.length < 10) next.message = "Please tell me a little more (at least 10 characters).";
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus("sending");
    try {
      const res = await fetch(CONTACT_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
    } catch {
      setStatus("error");
      window.turnstile?.reset(widgetId.current);
      setToken("");
    }
  }

  if (status === "sent") {
    return (
      <Box role="status" sx={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 3, py: 6 }}>
        <Box aria-hidden sx={{ width: 48, height: 48, borderRadius: "50%", bgcolor: ds("primarySoft"), color: "primary.main", display: "grid", placeItems: "center", fontSize: 22, fontWeight: 700 }}>
          ✓
        </Box>
        <Typography variant="h2" component="h2" sx={{ fontSize: "1.625rem" }}>
          Message sent
        </Typography>
        <Typography sx={{ color: "text.secondary" }}>Thanks. I&apos;ll reply to the email you gave.</Typography>
        <Button
          variant="secondary"
          size="small"
          onClick={() => {
            widgetId.current = undefined;
            setToken("");
            setStatus("idle");
          }}
        >
          Send another message
        </Button>
      </Box>
    );
  }

  return (
    <Box component="form" method="post" noValidate onSubmit={onSubmit} aria-label="Project enquiry" sx={{ display: "flex", flexDirection: "column", gap: 4.5 }}>
      <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" onReady={renderTurnstile} />
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 4 }}>
        <FormField name="name" label="Name" autoComplete="name" required error={!!errors.name} helperText={errors.name} />
        <FormField name="email" label="Email" type="email" autoComplete="email" required error={!!errors.email} helperText={errors.email} />
      </Box>
      <Box component="fieldset" sx={{ m: 0, p: 0, border: 0 }}>
        <Typography component="legend" sx={{ fontSize: "0.875rem", fontWeight: 600, mb: 2 }}>
          Project type
        </Typography>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
          {PROJECT_TYPES.map((t) => {
            const on = t.value === projectType;
            return (
              <Box
                key={t.value}
                component="button"
                type="button"
                aria-pressed={on}
                onClick={() => setProjectType(t.value)}
                sx={{
                  minHeight: 44,
                  px: 4,
                  borderRadius: `${radius.md}px`,
                  border: 1,
                  borderColor: on ? "primary.main" : "divider",
                  bgcolor: on ? "primary.main" : "transparent",
                  color: on ? "primary.contrastText" : "text.primary",
                  font: "600 0.875rem var(--font-inter), sans-serif",
                  cursor: "pointer",
                  "&:focus-visible": { outline: "2px solid", outlineColor: "primary.main", outlineOffset: 2 },
                }}
              >
                {t.label}
              </Box>
            );
          })}
        </Box>
      </Box>
      <FormField
        name="message"
        label="Message"
        multiline
        minRows={5}
        required
        placeholder="What's the problem, and what does a good result look like?"
        error={!!errors.message}
        helperText={errors.message}
      />
      <FormField name="timeline" label="Timeline (optional)" select defaultValue="Not sure yet">
        {TIMELINES.map((t) => (
          <MenuItem key={t} value={t}>
            {t}
          </MenuItem>
        ))}
      </FormField>
      {/* Honeypot: hidden from people, filled by bots. */}
      <Box aria-hidden sx={{ position: "absolute", left: -10000, width: 1, height: 1, overflow: "hidden" }}>
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </Box>
      <Box ref={widget} sx={{ minHeight: 65 }} />
      {status === "error" && (
        <Typography role="alert" sx={{ color: "error.main", fontSize: "0.875rem" }}>
          The message didn&apos;t send. Please try again, or email me at <a href={`mailto:${PUBLIC_EMAIL}`}>{PUBLIC_EMAIL}</a>.
        </Typography>
      )}
      <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", columnGap: 5, rowGap: 3 }}>
        <Button type="submit" size="large" disabled={!ready || status === "sending"}>
          {status === "sending" ? "Sending…" : "Send message"}
        </Button>
        <Typography sx={{ fontSize: "0.8125rem", color: "text.secondary" }}>Your details are only used to reply to you.</Typography>
      </Box>
    </Box>
  );
}

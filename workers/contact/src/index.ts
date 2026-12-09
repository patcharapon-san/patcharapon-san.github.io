/**
 * Contact form endpoint for the portfolio site.
 *
 * Browser form -> this Worker -> Resend -> owner's inbox.
 * The Resend API key and the receiving address live only in Worker secrets,
 * never in this repo or in browser code.
 */

export interface Env {
  RESEND_API_KEY: string; // secret
  TO_EMAIL: string; // secret: receiving inbox (must be the Resend account email while using the test sender)
  FROM_EMAIL?: string; // var: defaults to Resend's test sender
  ALLOWED_ORIGINS: string; // var: comma-separated
  TURNSTILE_SECRET?: string; // secret: required; without it every submission is refused (503)
  TURNSTILE_HOSTNAMES?: string; // var: comma-separated hostnames the Turnstile token must come from
  RATE_LIMITER?: { limit(opts: { key: string }): Promise<{ success: boolean }> };
}

export const PROJECT_TYPES = ["consulting", "build", "audit-devops", "other"] as const;
type ProjectType = (typeof PROJECT_TYPES)[number];

export interface ContactInput {
  name: string;
  email: string;
  projectType: ProjectType;
  message: string;
  timeline?: string;
}

const LIMITS = { name: 100, email: 254, message: 5000, timeline: 100 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DEFAULT_FROM = "Portfolio Contact <onboarding@resend.dev>";

export function validate(body: unknown): { ok: true; data: ContactInput } | { ok: false; error: string } {
  if (!body || typeof body !== "object") return { ok: false, error: "invalid_body" };
  const b = body as Record<string, unknown>;
  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

  const name = str(b.name);
  const email = str(b.email);
  const message = str(b.message);
  const timeline = str(b.timeline);
  const projectType = str(b.projectType) as ProjectType;

  if (!name || name.length > LIMITS.name) return { ok: false, error: "invalid_name" };
  if (!EMAIL_RE.test(email) || email.length > LIMITS.email) return { ok: false, error: "invalid_email" };
  if (!PROJECT_TYPES.includes(projectType)) return { ok: false, error: "invalid_project_type" };
  if (message.length < 10 || message.length > LIMITS.message) return { ok: false, error: "invalid_message" };
  if (timeline.length > LIMITS.timeline) return { ok: false, error: "invalid_timeline" };
  // Header-injection guard: no line breaks in single-line fields.
  if (/[\r\n]/.test(name + email + timeline)) return { ok: false, error: "invalid_characters" };

  return { ok: true, data: { name, email, projectType, message, timeline: timeline || undefined } };
}

export function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function buildEmail(d: ContactInput) {
  const subject = `Portfolio enquiry: ${d.projectType} from ${d.name}`;
  const rows: [string, string][] = [
    ["Name", d.name],
    ["Email", d.email],
    ["Project type", d.projectType],
    ["Timeline", d.timeline ?? "-"],
  ];
  const text =
    rows.map(([k, v]) => `${k}: ${v}`).join("\n") + `\n\nMessage:\n${d.message}\n`;
  const html =
    `<table>${rows.map(([k, v]) => `<tr><td><b>${k}</b></td><td>${escapeHtml(v)}</td></tr>`).join("")}</table>` +
    `<p><b>Message</b></p><p style="white-space:pre-wrap">${escapeHtml(d.message)}</p>`;
  return { subject, text, html };
}

function corsHeaders(origin: string | null, env: Env): Record<string, string> {
  const allowed = env.ALLOWED_ORIGINS.split(",").map((s) => s.trim());
  const h: Record<string, string> = { Vary: "Origin" };
  if (origin && allowed.includes(origin)) {
    h["Access-Control-Allow-Origin"] = origin;
    h["Access-Control-Allow-Methods"] = "POST, OPTIONS";
    h["Access-Control-Allow-Headers"] = "Content-Type";
    h["Access-Control-Max-Age"] = "86400";
  }
  return h;
}

function json(status: number, body: object, headers: Record<string, string>) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...headers, "Content-Type": "application/json" },
  });
}

const list = (v: string | undefined) =>
  (v ?? "").split(",").map((x) => x.trim()).filter(Boolean);

async function verifyTurnstile(token: unknown, ip: string, secret: string, hostnames: string[]): Promise<boolean> {
  if (typeof token !== "string" || !token) return false;
  const form = new FormData();
  form.append("secret", secret);
  form.append("response", token);
  if (ip) form.append("remoteip", ip);
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: form,
  });
  const out = (await res.json()) as { success?: boolean; hostname?: string };
  // Also check where the token was issued, as Cloudflare recommends.
  return out.success === true && typeof out.hostname === "string" && hostnames.includes(out.hostname);
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const origin = request.headers.get("Origin");
    const cors = corsHeaders(origin, env);

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (request.method !== "POST") return json(405, { error: "method_not_allowed" }, cors);
    if (!cors["Access-Control-Allow-Origin"]) return json(403, { error: "origin_not_allowed" }, cors);

    const ip = request.headers.get("CF-Connecting-IP") ?? "";
    if (env.RATE_LIMITER) {
      const { success } = await env.RATE_LIMITER.limit({ key: ip || "unknown" });
      if (!success) return json(429, { error: "too_many_requests" }, cors);
    }

    let body: Record<string, unknown>;
    try {
      body = (await request.json()) as Record<string, unknown>;
    } catch {
      return json(400, { error: "invalid_json" }, cors);
    }

    // Honeypot: real visitors never fill the hidden "website" field. Pretend success.
    if (typeof body.website === "string" && body.website.trim() !== "") {
      return json(200, { ok: true }, cors);
    }

    // Fail closed: if the bot-check secret is missing, refuse instead of skipping the check.
    if (!env.TURNSTILE_SECRET) return json(503, { error: "bot_check_unavailable" }, cors);
    if (!(await verifyTurnstile(body.turnstileToken, ip, env.TURNSTILE_SECRET, list(env.TURNSTILE_HOSTNAMES)))) {
      return json(403, { error: "bot_check_failed" }, cors);
    }

    const v = validate(body);
    if (!v.ok) return json(400, { error: v.error }, cors);

    const { subject, text, html } = buildEmail(v.data);
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: env.FROM_EMAIL || DEFAULT_FROM,
        to: [env.TO_EMAIL],
        reply_to: v.data.email,
        subject,
        text,
        html,
      }),
    });

    if (!res.ok) {
      // Log status only; never log the visitor's message or the key.
      console.error("resend_failed", res.status);
      return json(502, { error: "send_failed" }, cors);
    }
    return json(200, { ok: true }, cors);
  },
};

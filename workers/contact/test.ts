// Run: node --experimental-strip-types workers/contact/test.ts
import assert from "node:assert/strict";
import worker, { validate, escapeHtml, type Env } from "./src/index.ts";

const ORIGIN = "https://patcharapon-san.github.io";
const env: Env = {
  RESEND_API_KEY: "test-key",
  TO_EMAIL: "owner@example.com",
  ALLOWED_ORIGINS: ORIGIN,
  TURNSTILE_SECRET: "s",
  TURNSTILE_HOSTNAMES: "patcharapon-san.github.io",
};
const good = { name: "Ann", email: "ann@example.com", projectType: "build", message: "Need a storefront built.", turnstileToken: "tok" };

let sent: { url: string; body: any }[] = [];
let resendStatus = 200;
let turnstile: { success: boolean; hostname?: string } = { success: true, hostname: "patcharapon-san.github.io" };
globalThis.fetch = (async (url: string, init: RequestInit) => {
  if (url.includes("turnstile")) {
    const token = (init.body as FormData).get("response");
    return new Response(JSON.stringify(token === "tok" ? turnstile : { success: false }));
  }
  sent.push({ url, body: JSON.parse(String(init.body)) });
  return new Response("{}", { status: resendStatus });
}) as typeof fetch;

const post = (body: unknown, origin = ORIGIN, e: Env = env) =>
  worker.fetch(
    new Request("https://w.example/", {
      method: "POST",
      headers: { Origin: origin, "Content-Type": "application/json" },
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
    e,
  );

let n = 0;
async function t(name: string, fn: () => Promise<void> | void) {
  sent = [];
  resendStatus = 200;
  turnstile = { success: true, hostname: "patcharapon-san.github.io" };
  await fn();
  n++;
  console.log("ok", name);
}

await t("valid submission sends one email with reply_to = visitor", async () => {
  const r = await post(good);
  assert.equal(r.status, 200);
  assert.equal(r.headers.get("Access-Control-Allow-Origin"), ORIGIN);
  assert.equal(sent.length, 1);
  assert.equal(sent[0].url, "https://api.resend.com/emails");
  assert.deepEqual(sent[0].body.to, ["owner@example.com"]);
  assert.equal(sent[0].body.reply_to, "ann@example.com");
  assert.match(sent[0].body.from, /onboarding@resend\.dev/);
});

await t("unknown origin is rejected and nothing is sent", async () => {
  const r = await post(good, "https://evil.example");
  assert.equal(r.status, 403);
  assert.equal(sent.length, 0);
});

await t("preflight returns CORS headers", async () => {
  const r = await worker.fetch(new Request("https://w.example/", { method: "OPTIONS", headers: { Origin: ORIGIN } }), env);
  assert.equal(r.status, 204);
  assert.equal(r.headers.get("Access-Control-Allow-Methods"), "POST, OPTIONS");
});

await t("GET is not allowed", async () => {
  const r = await worker.fetch(new Request("https://w.example/", { headers: { Origin: ORIGIN } }), env);
  assert.equal(r.status, 405);
});

await t("honeypot filled: fake success, nothing sent", async () => {
  const r = await post({ ...good, website: "spam.example" });
  assert.equal(r.status, 200);
  assert.equal(sent.length, 0);
});

await t("invalid JSON -> 400", async () => {
  assert.equal((await post("{bad")).status, 400);
});

await t("validation errors", () => {
  assert.equal(validate({ ...good, email: "nope" }).ok, false);
  assert.equal(validate({ ...good, projectType: "pricing" }).ok, false);
  assert.equal(validate({ ...good, message: "short" }).ok, false);
  assert.equal(validate({ ...good, name: "" }).ok, false);
  assert.equal(validate({ ...good, name: "a\r\nBcc: x@y.z" }).ok, false);
  assert.equal(validate({ ...good, message: "x".repeat(5001) }).ok, false);
  assert.equal(validate(good).ok, true);
});

await t("HTML in message is escaped", async () => {
  await post({ ...good, message: "<script>alert(1)</script> hello" });
  assert.ok(!sent[0].body.html.includes("<script>"));
  assert.equal(escapeHtml(`<a href="x">'&`), "&lt;a href=&quot;x&quot;&gt;&#39;&amp;");
});

await t("Resend failure -> 502", async () => {
  resendStatus = 500;
  assert.equal((await post(good)).status, 502);
});

await t("rate limit -> 429, nothing sent", async () => {
  const r = await post(good, ORIGIN, { ...env, RATE_LIMITER: { limit: async () => ({ success: false }) } });
  assert.equal(r.status, 429);
  assert.equal(sent.length, 0);
});

await t("missing Turnstile token -> 403", async () => {
  const r = await post({ ...good, turnstileToken: undefined });
  assert.equal(r.status, 403);
  assert.equal(sent.length, 0);
});

await t("token from another hostname -> 403", async () => {
  turnstile = { success: true, hostname: "evil.example" };
  const r = await post(good);
  assert.equal(r.status, 403);
  assert.equal(sent.length, 0);
});

await t("no Turnstile secret -> 503 (fail closed), nothing sent", async () => {
  const r = await post(good, ORIGIN, { ...env, TURNSTILE_SECRET: undefined });
  assert.equal(r.status, 503);
  assert.equal(sent.length, 0);
});

await t("localhost is not allowed in production settings", async () => {
  const r = await post(good, "http://localhost:3000");
  assert.equal(r.status, 403);
  assert.equal(sent.length, 0);
});

console.log(`\n${n} tests passed`);

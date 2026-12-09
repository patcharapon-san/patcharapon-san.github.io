// Public contact settings. The Worker URL is public by design; the Resend key
// and receiving inbox live only in Worker secrets (see workers/contact/README.md).
export const CONTACT_ENDPOINT =
  process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ?? "https://portfolio-contact.p-sangsartra.workers.dev";

export const PUBLIC_EMAIL = "p.sangsartra@gmail.com";

// Cloudflare Turnstile site key (public by design; the secret stays in the Worker).
// In local dev, Cloudflare's always-pass test key is used, because the real key
// only works on patcharapon-san.github.io.
export const TURNSTILE_SITE_KEY =
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ??
  (process.env.NODE_ENV === "production" ? "0x4AAAAAAGjo5VkoFA31zAlD" : "1x00000000000000000000AA");

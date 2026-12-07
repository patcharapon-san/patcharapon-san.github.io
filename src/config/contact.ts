// Public contact settings. The Worker URL is public by design; the Resend key
// and receiving inbox live only in Worker secrets (see workers/contact/README.md).
export const CONTACT_ENDPOINT =
  process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ?? "https://portfolio-contact.p-sangsartra.workers.dev";

export const PUBLIC_EMAIL = "p.sangsartra@gmail.com";

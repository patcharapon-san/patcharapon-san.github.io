// Cloudflare Web Analytics site token. It is public by design (it ships in every
// page). Leave empty to turn analytics off. It only loads in production builds.
// Get it from Cloudflare: Analytics & Logs → Web Analytics → your site → Manage site.
export const CF_ANALYTICS_TOKEN = process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN ?? "";

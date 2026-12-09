import Script from "next/script";
import { CF_ANALYTICS_TOKEN } from "@/config/analytics";

/** Cloudflare Web Analytics: no cookies, no personal data. Renders nothing until a token is set. */
export default function Analytics() {
  if (!CF_ANALYTICS_TOKEN || process.env.NODE_ENV !== "production") return null;
  return (
    <Script
      defer
      strategy="afterInteractive"
      src="https://static.cloudflareinsights.com/beacon.min.js"
      data-cf-beacon={JSON.stringify({ token: CF_ANALYTICS_TOKEN })}
    />
  );
}

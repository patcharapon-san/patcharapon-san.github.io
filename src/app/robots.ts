import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/design-system/" },
    sitemap: "https://patcharapon-san.github.io/sitemap.xml",
  };
}

import type { MetadataRoute } from "next";
import { demos } from "@/data/demos";
import { caseStudyProjects } from "@/data/projects";

export const dynamic = "force-static";

const SITE_URL = "https://patcharapon-san.github.io";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/services/",
    "/work/",
    ...caseStudyProjects.map((p) => `/work/${p.slug}/`),
    "/demos/",
    ...demos.map((d) => `/demos/${d.slug}/`),
    "/about/",
    "/contact/",
  ];
  return paths.map((path) => ({ url: `${SITE_URL}${path}` }));
}

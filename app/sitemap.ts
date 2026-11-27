import type { MetadataRoute } from "next";
import { LEGAL_FINAL, site } from "@/content/site";

// Draft legal pages stay out until LEGAL_FINAL is true.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/solutions", "/technology-security", "/about", "/contact", ...(LEGAL_FINAL ? ["/privacy", "/terms"] : [])];
  return paths.map((p) => ({ url: `${site.url}${p === "/" ? "" : p}`, changeFrequency: "monthly", priority: p === "/" ? 1 : 0.7 }));
}

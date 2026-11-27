// Page metadata with matching Open Graph and Twitter tags. The OG image comes from each route's opengraph-image.
import type { Metadata } from "next";

export function meta(title: string, description: string, path: string, extra: Metadata = {}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: "AZNEX", locale: "en_AE", type: "website" },
    twitter: { card: "summary_large_image", title, description },
    ...extra,
  };
}

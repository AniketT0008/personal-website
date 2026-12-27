import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

export function pageMetadata(path: string, label: string, description: string): Metadata {
  const title = `${label} — ${siteConfig.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { images: [{ url: "/social/portfolio.png", width: 1200, height: 630 }], title, description, url: path, siteName: siteConfig.name, type: "website" },
    twitter: { images: ["/social/portfolio.png"], card: "summary_large_image", title, description },
  };
}

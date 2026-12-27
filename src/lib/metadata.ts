import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

export function pageMetadata(path: string, label: string, description: string): Metadata {
  const title = `${label} — ${siteConfig.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: siteConfig.name, type: "website" },
    twitter: { card: "summary", title, description },
  };
}

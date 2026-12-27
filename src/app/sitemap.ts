import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/about", "/contact", "/experience", "/skills",
    ...projects.map(project => `/projects/${project.id}`)];
  return paths.map(path => ({ url: new URL(path, siteConfig.url).href }));
}

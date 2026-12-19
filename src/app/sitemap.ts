import type { MetadataRoute } from "next";
import { projetos } from "./utils/projectsData";
import { siteUrl } from "./utils/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/projects`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/experience`, changeFrequency: "monthly", priority: 0.7 },
  ];

  const projectPages: MetadataRoute.Sitemap = projetos.map((p) => ({
    url: `${siteUrl}/projectDetails/${p.id}`,
    changeFrequency: "monthly",
    priority: 0.8,
    // O sitemap exige URLs absolutas (capas locais ficam em /public)
    images: [p.cover.startsWith("/") ? `${siteUrl}${p.cover}` : p.cover],
  }));

  return [...pages, ...projectPages];
}

import type { MetadataRoute } from "next";
import { projectList } from "@/data/projects";
import { absoluteUrl, pages } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...Object.keys(pages),
    ...projectList.map(({ slug }) => `/projects/${slug}`),
  ];

  return paths.map((path) => ({ url: absoluteUrl(path) }));
}

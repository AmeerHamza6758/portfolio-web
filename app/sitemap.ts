import type { MetadataRoute } from "next";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: profile.website, priority: 1 },
    { url: `${profile.website}/resume`, priority: 0.8 },
    ...projects.map((project) => ({
      url: `${profile.website}/projects/${project.slug}`,
      priority: 0.6,
    })),
  ];
}

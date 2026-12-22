"use client";

import { useState, useMemo } from "react";
import { projects, projectCategories, totalProjectsClaim, pendingProjectsNote } from "@/data/projects";
import type { Project, ProjectCategory } from "@/types/portfolio";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectCard } from "@/components/ui/project-card";
import { ProjectModal } from "@/components/ui/project-modal";
import { cn } from "@/lib/utils";

export function ProjectArchive() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const visibleProjects = useMemo(() => {
    const filtered =
      activeCategory === "All"
        ? projects
        : projects.filter(
            (project) =>
              project.category === activeCategory || project.tags.includes(activeCategory)
          );
    return [...filtered].sort((a, b) => Number(b.links.length > 0) - Number(a.links.length > 0));
  }, [activeCategory]);

  return (
    <section id="projects" className="py-20 sm:py-24 bg-surface-alt/70 border-b border-line">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <SectionHeading
            eyebrow={`All Projects · ${totalProjectsClaim} Delivered`}
            title="Complete portfolio of live platforms & additional builds"
            description="Every production app, SaaS portal, marketplace, mobile build, and web project in one filterable directory — with roles, architecture highlights, and live links where available."
          />
          <p className="font-mono text-xs text-ink-muted bg-surface border border-line rounded-xl px-4 py-3 max-w-sm">
            {pendingProjectsNote}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 mb-10" role="tablist" aria-label="Filter projects by category">
          {projectCategories.map((category) => {
            const isActive = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all cursor-pointer border",
                  isActive
                    ? "bg-inverse text-on-inverse border-inverse"
                    : "bg-surface text-ink-muted border-line hover:text-ink hover:border-ink/30"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProjects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              onInspect={setSelectedProject}
            />
          ))}
        </div>

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </section>
  );
}

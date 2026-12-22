import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import type { Project } from "@/types/portfolio";
import { ProjectPreview } from "@/components/ui/project-preview";

interface ProjectCardProps {
  project: Project;
  onInspect: (project: Project) => void;
}

export function ProjectCard({ project, onInspect }: ProjectCardProps) {
  const hasLiveLink = project.links.length > 0;

  return (
    <article className="reveal group flex flex-col justify-between rounded-2xl border border-line bg-surface p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-ink/25 hover:shadow-md">
      <div>
        <button
          type="button"
          onClick={() => onInspect(project)}
          aria-label={`Preview ${project.title}`}
          className="block w-full text-left mb-5 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
        >
          <ProjectPreview project={project} />
        </button>

        <div className="flex items-center justify-between gap-3 mb-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-alt px-3 py-1 font-mono text-[11px] font-medium text-ink">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: project.accentColor }}
            />
            {project.category}
          </span>
          {hasLiveLink ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-2.5 py-1 font-mono text-[10px] font-medium text-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Live
            </span>
          ) : (
            <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
              {project.timeline}
            </span>
          )}
        </div>

        <h3 className="text-lg font-bold tracking-[-0.02em] text-ink group-hover:text-accent transition-colors">
          {project.title}
        </h3>
        <p className="mt-1 text-xs font-semibold text-accent">{project.role}</p>
        <p className="mt-2.5 text-sm leading-relaxed text-ink-muted line-clamp-3">
          {project.summary}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-bg border border-line px-2 py-1 font-mono text-[11px] text-ink-muted"
            >
              {tech}
            </span>
          ))}
          {project.stack.length > 4 ? (
            <span className="rounded-md bg-bg border border-line px-2 py-1 font-mono text-[11px] text-ink-muted">
              +{project.stack.length - 4}
            </span>
          ) : null}
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-line flex items-center justify-between gap-3">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => onInspect(project)}
            className="text-xs font-semibold text-ink hover:text-accent transition-colors cursor-pointer"
          >
            Quick Overview
          </button>
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1 text-xs font-medium text-ink-muted hover:text-ink transition-colors"
          >
            <span>Case Study</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {hasLiveLink ? (
          <a
            href={project.links[0].url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:text-accent-hover transition-colors"
          >
            <span>Visit</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        ) : null}
      </div>
    </article>
  );
}

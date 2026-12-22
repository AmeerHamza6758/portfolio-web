"use client";

import { useEffect } from "react";
import Link from "next/link";
import { X, ExternalLink, ArrowRight, CheckCircle2 } from "lucide-react";
import type { Project } from "@/types/portfolio";
import { ButtonLink } from "@/components/ui/button";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-dark-bg/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl bg-surface border border-line shadow-2xl p-6 sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-line">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
              {project.category} · {project.timeline}
            </p>
            <h3
              id="project-modal-title"
              className="mt-1.5 text-2xl font-bold tracking-[-0.025em] text-ink"
            >
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-ink-muted">{project.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project preview"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line hover:bg-surface-alt transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-5 text-sm sm:text-[15px] leading-relaxed text-ink-muted">
          {project.description}
        </p>

        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
          {project.metrics.map((metric) => (
            <div key={metric.label} className="rounded-xl bg-bg border border-line p-3.5">
              <p className="font-display text-lg font-bold text-ink">{metric.value}</p>
              <p className="text-xs text-ink-muted mt-0.5">{metric.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-6">
          <h4 className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted mb-3">
            Key Contributions
          </h4>
          <ul className="space-y-2.5">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-ink">
                <CheckCircle2 className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6">
          <h4 className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted mb-3">
            Tech Stack
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md bg-bg border border-line px-2.5 py-1 font-mono text-xs text-ink"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-5 border-t border-line flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            {project.links.map((link) => (
              <ButtonLink
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                variant={link.type === "live" ? "primary" : "secondary"}
                size="sm"
              >
                <span>{link.label}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </ButtonLink>
            ))}
          </div>
          <Link
            href={`/projects/${project.slug}`}
            onClick={onClose}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover transition-colors"
          >
            <span>Open full case study</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

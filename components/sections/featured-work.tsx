import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { projects } from "@/data/projects";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectPreview } from "@/components/ui/project-preview";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function FeaturedWork() {
  const featured = projects.filter((project) => project.featured);

  return (
    <section id="work" className="py-20 sm:py-24 border-b border-line">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <SectionHeading
            eyebrow="Production Apps"
            title="Live platforms with active domains and real users"
            description="Seven production web and mobile builds spanning healthcare AI, sustainability forums, marketplaces, event platforms, contractor SaaS, real estate, and digital transformation."
          />
          <ButtonLink href="/#projects" variant="secondary" size="sm">
            <span>Browse all projects</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </ButtonLink>
        </div>

        <div className="space-y-16 lg:space-y-24">
          {featured.map((project, index) => {
            const reversed = index % 2 === 1;
            const primaryLink = project.links[0];
            return (
              <article
                key={project.slug}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div className={cn("reveal-zoom lg:col-span-6", reversed && "lg:order-2")}>
                  {primaryLink ? (
                    <a
                      href={primaryLink.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${project.title}`}
                      className="group block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-bg"
                    >
                      <ProjectPreview project={project} />
                    </a>
                  ) : (
                    <ProjectPreview project={project} />
                  )}
                </div>

                <div className={reversed ? "lg:col-span-6 lg:order-1" : "lg:col-span-6"}>
                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    <span className="font-mono text-xs text-accent font-medium uppercase tracking-[0.12em]">
                      0{index + 1} · {project.category}
                    </span>
                    {project.deployment ? (
                      <span className="rounded-full bg-surface border border-line px-2.5 py-0.5 font-mono text-[10px] text-ink-muted">
                        {project.deployment}
                      </span>
                    ) : null}
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-ink leading-tight">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-semibold text-accent">
                    Role: {project.role}
                  </p>
                  <p className="mt-1 text-sm font-medium text-ink-muted">
                    {project.subtitle}
                  </p>

                  <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-ink-muted">
                    {project.description}
                  </p>

                  <div className="mt-6 grid grid-cols-3 gap-3 py-4 border-y border-line">
                    {project.metrics.map((metric) => (
                      <div key={metric.label}>
                        <p className="font-display text-base sm:text-lg font-bold text-ink">
                          {metric.value}
                        </p>
                        <p className="text-[11px] sm:text-xs text-ink-muted mt-0.5">
                          {metric.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-surface border border-line px-2.5 py-1 font-mono text-[11px] text-ink"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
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
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-semibold text-ink hover:text-accent transition-colors"
                    >
                      <span>Case Study</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

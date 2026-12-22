import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink } from "lucide-react";
import { projects } from "@/data/projects";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ProjectPreview } from "@/components/ui/project-preview";
import { ButtonLink } from "@/components/ui/button";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) {
    return { title: "Project Not Found — Ameer Hamza" };
  }
  return {
    title: `${project.title} — Ameer Hamza`,
    description: project.summary,
    openGraph: {
      title: `${project.title} — Ameer Hamza`,
      description: project.summary,
      type: "article",
      siteName: "Ameer Hamza",
      images: [
        {
          url: "/opengraph-image.jpg",
          width: 1200,
          height: 630,
          alt: "Ameer Hamza, Senior Software Engineer and Mobile App Lead",
        },
      ],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const nextProject = projects[(index + 1) % projects.length];

  return (
    <>
      <Header />
      <main className="flex-1">
        <div className="max-w-[1040px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted hover:text-ink transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to all projects</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="rounded-full bg-accent-soft px-3 py-1 font-mono text-xs font-medium text-accent">
              {project.category}
            </span>
            <span className="font-mono text-xs text-ink-muted">{project.timeline}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-ink">
            {project.title}
          </h1>
          <p className="mt-3 text-lg text-ink-muted">{project.subtitle}</p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            {project.links.map((link) => (
              <ButtonLink
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                variant={link.type === "live" ? "primary" : "secondary"}
                size="md"
              >
                <span>{link.label}</span>
                <ExternalLink className="h-4 w-4" />
              </ButtonLink>
            ))}
          </div>

          <div className="mt-10">
            <ProjectPreview project={project} />
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-2xl border border-line bg-surface p-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">Role</p>
              <p className="mt-1 text-sm font-semibold text-ink">{project.role}</p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">Deployment</p>
              <p className="mt-1 text-sm font-semibold text-ink">
                {project.deployment ?? "Production Environment"}
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">Primary Focus</p>
              <p className="mt-1 text-sm font-semibold text-ink">{project.category}</p>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-10">
            <div className="md:col-span-7 space-y-6">
              <div>
                <h2 className="text-xl font-bold tracking-[-0.02em] text-ink">Overview</h2>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">
                  {project.description}
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold tracking-[-0.02em] text-ink">Key Deliverables</h2>
                <ul className="mt-4 space-y-3">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[15px] text-ink">
                      <CheckCircle2 className="h-4 w-4 text-accent shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="md:col-span-5 space-y-6">
              <div className="rounded-2xl border border-line bg-surface p-6">
                <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-accent mb-4">
                  Highlights
                </h2>
                <div className="space-y-4">
                  {project.metrics.map((metric) => (
                    <div key={metric.label} className="border-b border-line pb-3 last:border-b-0 last:pb-0">
                      <p className="font-display text-2xl font-bold text-ink">{metric.value}</p>
                      <p className="text-xs text-ink-muted mt-0.5">{metric.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-line bg-surface p-6">
                <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-accent mb-4">
                  Technology Stack
                </h2>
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
            </div>
          </div>

          <div className="mt-14 pt-8 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">Next Project</p>
              <p className="text-lg font-bold text-ink mt-1">{nextProject.title}</p>
            </div>
            <ButtonLink href={`/projects/${nextProject.slug}`} variant="secondary" size="md">
              <span>View Case Study</span>
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

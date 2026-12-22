import Link from "next/link";
import { ArrowRight, ExternalLink, Smartphone, CheckCircle2 } from "lucide-react";
import { mobileApps } from "@/data/mobile-apps";
import { DarkSectionBackground } from "@/components/background/site-background";
import { SectionHeading } from "@/components/ui/section-heading";

export function MobileApps() {
  return (
    <section id="mobile" className="relative isolate py-20 sm:py-24 bg-dark-bg text-dark-ink border-b border-dark-line">
      <DarkSectionBackground />
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <SectionHeading
            eyebrow="Mobile Applications · React Native"
            title="Cross-platform mobile apps engineered for real-world users"
            description="Dedicated iOS and Android apps built with React Native, TypeScript, real-time sockets, barcode onboarding, Firebase push notifications, and voice AI."
            dark
          />
          <p className="font-mono text-xs text-dark-accent bg-dark-surface border border-dark-line rounded-xl px-4 py-3 max-w-xs">
            3 shipped mobile products · React Native · TypeScript · TanStack Query
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {mobileApps.map((app) => (
            <article
              key={app.id}
              className="reveal flex flex-col justify-between rounded-2xl border border-dark-line bg-dark-surface p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-dark-accent/50"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <span className="font-mono text-xs text-dark-accent font-medium">
                    {app.number} · {app.platform}
                  </span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-dark-bg border border-dark-line">
                    <Smartphone className="h-4 w-4" style={{ color: app.accentColor }} />
                  </span>
                </div>

                <div className="rounded-2xl bg-[#0B0F12] border-[2px] border-[#263138] p-4 mb-6">
                  <div className="mx-auto h-1 w-12 rounded-full bg-white/15 mb-3" />
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-dark-ink">{app.name}</span>
                    <span
                      className="rounded-full px-2 py-0.5 font-mono text-[9px] font-medium"
                      style={{
                        backgroundColor: `${app.accentColor}22`,
                        color: app.accentColor,
                      }}
                    >
                      {app.screenBadge}
                    </span>
                  </div>
                  <div className="space-y-2">
                    {app.screenItems.map((item) => (
                      <div
                        key={item.label}
                        className="flex items-center justify-between rounded-lg bg-white/5 px-3 py-2 text-[11px]"
                      >
                        <span className="text-dark-muted">{item.label}</span>
                        <span className="font-mono font-medium text-dark-ink">
                          {item.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <h3 className="text-xl font-bold tracking-[-0.02em] text-dark-ink">
                  {app.name}
                </h3>
                <p className="mt-1 text-xs font-semibold text-dark-accent">
                  Role: {app.role}
                </p>
                <p className="mt-1 text-xs text-dark-muted">{app.subtitle}</p>
                <p className="mt-3 text-sm leading-relaxed text-dark-muted">
                  {app.description}
                </p>

                <ul className="mt-4 space-y-2">
                  {app.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2 text-xs leading-relaxed text-dark-ink/90"
                    >
                      <CheckCircle2
                        className="h-3.5 w-3.5 shrink-0 mt-0.5"
                        style={{ color: app.accentColor }}
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {app.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-dark-bg border border-dark-line px-2 py-1 font-mono text-[10px] text-dark-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-dark-line flex items-center justify-between gap-3">
                <Link
                  href={`/projects/${app.caseStudySlug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-dark-ink hover:text-dark-accent transition-colors"
                >
                  <span>Case Study</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                {app.liveUrl ? (
                  <a
                    href={app.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-dark-accent hover:text-dark-ink transition-colors"
                  >
                    <span>Platform</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

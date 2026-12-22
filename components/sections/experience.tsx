"use client";

import { useState } from "react";
import { Briefcase, GraduationCap, MapPin } from "lucide-react";
import { experiences } from "@/data/experience";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

type TrackFilter = "all" | "engineering" | "teaching";

export function Experience() {
  const [track, setTrack] = useState<TrackFilter>("all");

  const visible = experiences.filter((item) =>
    track === "all" ? true : item.track === track
  );

  return (
    <section id="experience" className="py-20 sm:py-24 border-b border-line">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="Experience"
            title="Full-time engineer, part-time instructor"
            description="My full-time work has been building software with product companies. Alongside it, I taught web development part-time at DevCastle and across four NAVTTC batches."
          />

          <div className="inline-flex rounded-full bg-surface border border-line p-1 self-start lg:self-auto">
            {(
              [
                { id: "all", label: "All" },
                { id: "engineering", label: "Software engineering" },
                { id: "teaching", label: "Part-time teaching" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                aria-pressed={track === tab.id}
                onClick={() => setTrack(tab.id)}
                className={cn(
                  "rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer",
                  track === tab.id
                    ? "bg-inverse text-on-inverse"
                    : "text-ink-muted hover:text-ink"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-line border-t border-b border-line">
          {visible.map((item) => (
            <article
              key={item.id}
              className="reveal py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10"
            >
              <div className="lg:col-span-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-surface border border-line px-3 py-1 font-mono text-[11px] font-medium text-ink mb-3">
                  {item.track === "engineering" ? (
                    <Briefcase className="h-3.5 w-3.5 text-accent" />
                  ) : (
                    <GraduationCap className="h-3.5 w-3.5 text-accent" />
                  )}
                  <span>{item.employment}</span>
                  {item.current ? (
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  ) : null}
                </div>
                <p className="font-mono text-xs text-ink font-medium">{item.period}</p>
                <p className="text-xs text-ink-muted mt-1">{item.duration}</p>
                <p className="inline-flex items-center gap-1 text-xs text-ink-muted mt-2">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>{item.location}</span>
                </p>
              </div>

              <div className="lg:col-span-8">
                <h3 className="text-xl sm:text-2xl font-bold tracking-[-0.02em] text-ink">
                  {item.role}
                </h3>
                <p className="text-sm font-semibold text-accent mt-0.5">
                  {item.organization}
                </p>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-ink-muted">
                  {item.summary}
                </p>

                <ul className="mt-4 space-y-2">
                  {item.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm text-ink leading-relaxed"
                    >
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {item.stack && item.stack.length > 0 ? (
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-surface border border-line px-2.5 py-1 font-mono text-[11px] text-ink-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

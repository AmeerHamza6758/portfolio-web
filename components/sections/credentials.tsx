import { Award, GraduationCap } from "lucide-react";
import { education, certifications } from "@/data/credentials";
import { SectionHeading } from "@/components/ui/section-heading";

export function Credentials() {
  return (
    <section id="credentials" className="py-20 sm:py-24 border-b border-line">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Education & Certifications"
          title="Academic foundation and verified credentials"
          className="mb-14"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-accent">
              <GraduationCap className="h-4 w-4" />
              <span>Education</span>
            </div>
            {education.map((edu) => (
              <article
                key={edu.degree}
                className="rounded-2xl border border-line bg-surface p-6"
              >
                <p className="font-mono text-xs text-ink-muted">{edu.period}</p>
                <h3 className="mt-1.5 text-lg font-bold tracking-[-0.02em] text-ink">
                  {edu.degree}
                </h3>
                <p className="text-sm font-medium text-accent mt-1">
                  {edu.institution}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {edu.details}
                </p>
              </article>
            ))}
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-accent">
              <Award className="h-4 w-4" />
              <span>Certifications</span>
            </div>
            <div className="divide-y divide-line rounded-2xl border border-line bg-surface overflow-hidden">
              {certifications.map((cert) => (
                <div
                  key={cert.title}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-5 sm:px-6"
                >
                  <div>
                    <h3 className="text-base font-semibold text-ink">{cert.title}</h3>
                    <p className="text-sm text-ink-muted mt-0.5">{cert.issuer}</p>
                  </div>
                  <span className="self-start sm:self-center shrink-0 rounded-full bg-accent-soft px-3 py-1 font-mono text-[11px] font-medium text-accent">
                    {cert.badge}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

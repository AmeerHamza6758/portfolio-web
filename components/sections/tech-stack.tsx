import { skillGroups } from "@/data/skills";
import { SectionHeading } from "@/components/ui/section-heading";
import { TechIcon } from "@/components/ui/tech-icon";

export function TechStack() {
  return (
    <section id="stack" className="py-20 sm:py-24 border-b border-line">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Senior-level stack across frontend, backend, databases, cloud, and AI"
          description="Structured by engineering domain covering every layer required to architect, ship, secure, and scale production applications."
          className="mb-14"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillGroups.map((group, index) => (
            <div
              key={group.title}
              className={`reveal rounded-2xl border border-line bg-surface p-6 sm:p-8 flex flex-col justify-between ${
                index === skillGroups.length - 1 && skillGroups.length % 2 === 1
                  ? "md:col-span-2"
                  : ""
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-xl font-bold tracking-[-0.02em] text-ink">
                    {group.title}
                  </h3>
                  <span className="font-mono text-[11px] text-accent">
                    0{index + 1}
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-ink-muted">{group.subtitle}</p>
                <div
                  className={`mt-6 grid gap-2.5 ${
                    index === skillGroups.length - 1 && skillGroups.length % 2 === 1
                      ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6"
                      : "grid-cols-2 sm:grid-cols-3"
                  }`}
                >
                  {group.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-center gap-2.5 rounded-xl border border-line bg-bg px-3 py-2.5"
                    >
                      <TechIcon icon={skill.icon} />
                      <span className="text-xs sm:text-[13px] font-medium text-ink truncate">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {group.practices && group.practices.length > 0 ? (
                <div className="mt-5 pt-4 border-t border-line flex flex-wrap gap-1.5">
                  {group.practices.map((practice) => (
                    <span
                      key={practice}
                      className="rounded-full bg-surface-alt px-3 py-1 font-mono text-[11px] text-ink-muted"
                    >
                      {practice}
                    </span>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

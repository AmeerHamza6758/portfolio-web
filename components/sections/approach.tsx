import { approachSteps } from "@/data/services";
import { DarkSectionBackground } from "@/components/background/site-background";
import { SectionHeading } from "@/components/ui/section-heading";

export function Approach() {
  return (
    <section className="relative isolate py-20 sm:py-24 bg-dark-bg border-y border-dark-line text-dark-ink">
      <DarkSectionBackground />
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Engineering Approach"
          title="How projects move from raw brief to reliable production"
          description="Measured outcomes from real web, mobile, and cloud systems shipped across client and product teams."
          dark
          className="mb-14"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {approachSteps.map((item) => (
            <div
              key={item.step}
              className="reveal flex flex-col justify-between rounded-2xl bg-dark-surface border border-dark-line p-6"
            >
              <div>
                <p className="font-mono text-xs text-dark-accent">{item.step}</p>
                <h3 className="mt-3 text-lg font-bold tracking-[-0.02em] text-dark-ink">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-dark-muted">
                  {item.description}
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-dark-line">
                <p className="font-display text-2xl font-bold text-dark-accent">
                  {item.metric}
                </p>
                <p className="text-xs text-dark-muted mt-0.5">{item.metricLabel}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Layers, Smartphone, Sparkles, Server } from "lucide-react";
import { services } from "@/data/services";
import { SectionHeading } from "@/components/ui/section-heading";

const iconMap = {
  layers: Layers,
  smartphone: Smartphone,
  sparkles: Sparkles,
  server: Server,
};

export function Services() {
  return (
    <section id="services" className="py-20 sm:py-24 border-b border-line">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <SectionHeading
            eyebrow="Capabilities"
            title="Engineering services from UI design to production servers"
            description="Partnering with startups, healthcare teams, and institutions to ship maintainable software with zero handover gaps."
          />
          <p className="font-mono text-xs text-ink-muted lg:text-right max-w-xs">
            AWS EC2 · Hostinger VPS · Hetzner · NGINX · SSL/TLS · CI/CD
          </p>
        </div>

        <div className="reveal grid grid-cols-1 md:grid-cols-2 gap-px bg-line border border-line rounded-2xl overflow-hidden">
          {services.map((service) => {
            const Icon = iconMap[service.icon];
            return (
              <div
                key={service.number}
                className="bg-surface p-7 sm:p-9 transition-colors duration-200 hover:bg-bg"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-xs text-ink-muted">{service.number}</span>
                </div>
                <h3 className="text-xl font-bold tracking-[-0.02em] text-ink">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-ink-muted">
                  {service.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {service.deliverables.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-surface-alt px-3 py-1 font-mono text-[11px] font-medium text-ink"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

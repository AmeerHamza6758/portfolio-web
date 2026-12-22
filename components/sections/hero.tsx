import type { CSSProperties } from "react";
import Image from "next/image";
import { ArrowRight, Mail, MapPin } from "lucide-react";
import { NetworkCanvas } from "@/components/background/network-canvas";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/brand-icons";
import { profile } from "@/data/profile";
import { ButtonLink } from "@/components/ui/button";

const delay = (seconds: number) => ({ "--delay": `${seconds}s` }) as CSSProperties;

const networkLabels = ["AWS EC2", "Next.js", "React Native", "NestJS", "TypeScript", "PostgreSQL", "Firebase"];

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden hero-gradient">
      <div className="hero-network no-print pointer-events-none absolute inset-0 -z-10">
        <NetworkCanvas labels={networkLabels} />
      </div>
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 pt-10 pb-16 sm:pt-14 lg:min-h-[calc(100vh-128px)] lg:flex lg:flex-col lg:justify-center lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <h1 className="text-[36px] sm:text-6xl lg:text-[64px] font-extrabold tracking-[-0.04em] leading-[1.05] text-ink">
              <span className="hero-line">
                <span>{profile.greeting}</span>
              </span>
            </h1>
            <p
              className="hero-enter mt-2 font-display text-lg sm:text-2xl font-semibold tracking-[-0.02em] text-accent"
              style={delay(0.2)}
            >
              {profile.role}
            </p>

            <p
              className="hero-enter mt-5 max-w-[620px] text-base sm:text-[17px] leading-relaxed text-ink-muted"
              style={delay(0.3)}
            >
              {profile.intro.lead}{" "}
              <strong className="font-semibold text-ink">{profile.intro.emphasis}</strong>{" "}
              {profile.intro.rest}
            </p>

            <div className="hero-enter mt-7 flex flex-wrap items-center gap-3" style={delay(0.4)}>
              <ButtonLink href="/#work" variant="primary" size="lg">
                <span>View my work</span>
                <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href="/#contact" variant="secondary" size="lg">
                <span>Let&apos;s talk</span>
              </ButtonLink>
            </div>

            <div
              className="hero-enter mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-ink-muted"
              style={delay(0.5)}
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-accent" />
                {profile.location}
              </span>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-ink transition-colors"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-ink transition-colors"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 hover:text-ink transition-colors"
              >
                <Mail className="h-4 w-4" />
                <span>{profile.email}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-[340px] sm:max-w-[380px] lg:mr-4">
              <div
                aria-hidden="true"
                className="hero-backdrop absolute inset-0 translate-x-4 translate-y-4 rounded-[28px] backdrop-gradient"
              />
              <div className="hero-photo relative aspect-[5/6] overflow-hidden rounded-[28px] bg-dark-surface">
                <Image
                  src={profile.portraitPath}
                  alt="Portrait of Ameer Hamza"
                  fill
                  preload
                  sizes="(max-width: 640px) 340px, 380px"
                  className="object-cover object-top"
                />
              </div>
              <p
                className="hero-enter absolute -bottom-5 left-4 right-4 sm:-left-8 sm:right-auto flex items-center gap-2.5 rounded-2xl bg-surface px-4 py-3 text-[13px] font-semibold text-ink shadow-lg"
                style={delay(0.9)}
              >
                <span className="status-dot h-2 w-2 shrink-0 rounded-full bg-accent" />
                Open to full-time, part-time &amp; freelance
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

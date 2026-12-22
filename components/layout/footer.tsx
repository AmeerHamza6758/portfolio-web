import Link from "next/link";
import { Mail, ArrowUp } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/brand-icons";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="no-print bg-dark-bg text-dark-ink border-t border-dark-line">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <span className="h-9 w-9 rounded-lg bg-dark-surface border border-dark-line text-dark-ink font-display text-sm font-bold flex items-center justify-center">
            {profile.initials}
          </span>
          <div>
            <p className="font-display text-sm font-semibold">{profile.name}</p>
            <p className="text-xs text-dark-muted">
              {profile.location} · Full-Stack, React Native &amp; Cloud Deployment
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-sm text-dark-muted">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-dark-ink transition-colors"
          >
            <GitHubIcon className="h-4 w-4" />
            <span>GitHub</span>
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-dark-ink transition-colors"
          >
            <LinkedInIcon className="h-4 w-4" />
            <span>LinkedIn</span>
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-1.5 hover:text-dark-ink transition-colors"
          >
            <Mail className="h-4 w-4" />
            <span>Email</span>
          </a>
          <Link
            href="/#top"
            className="inline-flex items-center gap-1 text-dark-accent hover:text-dark-ink transition-colors font-mono text-xs"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
      <div className="border-t border-dark-line">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-dark-muted">
          <p>&copy; 2026 {profile.name}. Built with Next.js &amp; TypeScript.</p>
          <p className="font-mono">Design · Development · VPS &amp; AWS Deployment</p>
        </div>
      </div>
    </footer>
  );
}

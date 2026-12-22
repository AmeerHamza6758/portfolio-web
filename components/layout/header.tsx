"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, Download, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { ButtonLink } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Home", href: "/#top", sections: ["top"] },
  { label: "Services", href: "/#services", sections: ["services"] },
  { label: "Projects", href: "/#work", sections: ["work", "mobile", "projects"] },
  { label: "Skills", href: "/#stack", sections: ["stack"] },
  { label: "Experience", href: "/#experience", sections: ["experience", "credentials"] },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries.find((entry) => entry.isIntersecting);
        if (current) setActiveSection(current.target.id);
      },
      { rootMargin: "-45% 0px -54% 0px" }
    );
    document
      .querySelectorAll("main > section[id]")
      .forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={cn(
          "no-print sticky top-0 z-50 w-full transition-colors duration-200",
          scrolled
            ? "bg-bg/92 backdrop-blur-md border-b border-line"
            : "bg-bg border-b border-transparent"
        )}
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 h-[72px] flex items-center justify-between gap-4">
          <Link
            href="/#top"
            className="inline-flex items-center gap-2.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg"
          >
            <span className="h-9 w-9 rounded-lg bg-inverse text-on-inverse font-display text-sm font-bold flex items-center justify-center tracking-tight">
              {profile.initials}
            </span>
            <span className="font-display font-bold text-[15px] tracking-[-0.02em] text-ink">
              {profile.name}
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
            {navItems.map((item) => {
              const isActive = activeSection !== null && item.sections.includes(activeSection);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "text-sm font-medium transition-colors relative py-1 after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:origin-left after:rounded-full after:bg-accent after:transition-transform after:duration-300 hover:text-ink hover:after:scale-x-100",
                    isActive ? "text-ink after:scale-x-100" : "text-ink-muted after:scale-x-0"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <ThemeToggle className="h-10 w-10" />
            <ButtonLink href="/resume" variant="ghost" size="sm">
              <Download className="h-3.5 w-3.5" />
              <span>Resume</span>
            </ButtonLink>
            <ButtonLink href="/#contact" variant="primary" size="sm">
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </ButtonLink>
          </div>

          <div className="lg:hidden flex items-center gap-2.5">
            <ThemeToggle className="h-11 w-11" />
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-ink"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <div className="no-print lg:hidden fixed inset-0 top-[72px] z-40 bg-bg border-t border-line flex flex-col justify-between p-6 overflow-y-auto">
          <nav className="flex flex-col divide-y divide-line" aria-label="Mobile">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="py-4 text-xl font-display font-semibold text-ink hover:text-accent transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/resume"
              onClick={() => setMenuOpen(false)}
              className="py-4 text-xl font-display font-semibold text-ink hover:text-accent transition-colors"
            >
              Resume
            </Link>
          </nav>

          <div className="pt-8 space-y-3">
            <ButtonLink
              href="/#contact"
              variant="primary"
              size="lg"
              className="w-full"
              onClick={() => setMenuOpen(false)}
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink
              href={profile.resumePath}
              variant="secondary"
              size="lg"
              className="w-full"
              download
            >
              <Download className="h-4 w-4" />
              <span>Download Resume PDF</span>
            </ButtonLink>
          </div>
        </div>
      ) : null}
    </>
  );
}

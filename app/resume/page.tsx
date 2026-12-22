"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, Download, Printer } from "lucide-react";
import { profile } from "@/data/profile";
import { education, certifications } from "@/data/credentials";
import { resume } from "@/data/resume";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Button, ButtonLink } from "@/components/ui/button";

const displayUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "");

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default function ResumePage() {
  return (
    <>
      <Header />
      <main className="flex-1 py-10 sm:py-14 print:p-0">
        <div className="max-w-[920px] mx-auto px-5 sm:px-8 print:max-w-none print:p-0">
          <div className="no-print flex flex-wrap items-center justify-between gap-4 mb-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted hover:text-ink transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to portfolio</span>
            </Link>

            <div className="flex items-center gap-2.5">
              <Button variant="secondary" size="sm" onClick={() => window.print()}>
                <Printer className="h-3.5 w-3.5" />
                <span>Print</span>
              </Button>
              <ButtonLink href={profile.resumePath} variant="primary" size="sm" download>
                <Download className="h-3.5 w-3.5" />
                <span>Download PDF</span>
              </ButtonLink>
            </div>
          </div>

          <article className="resume rounded-2xl border border-line bg-surface p-6 sm:p-11 shadow-sm">
            <header>
              <h1>{profile.name}</h1>
              <p className="resume-title">{resume.title}</p>
              <p>
                {profile.location} | <a href={profile.phoneHref}>{profile.phone}</a> |{" "}
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </p>
              <p>
                <a href={profile.website}>{profile.websiteLabel}</a> |{" "}
                <a href={profile.linkedin}>{profile.linkedinLabel}</a> |{" "}
                <a href={profile.github}>{profile.githubLabel}</a>
              </p>
            </header>

            <Section title="Professional Summary">
              <p>{resume.summary}</p>
            </Section>

            <Section title="Technical Skills">
              {resume.skills.map((group) => (
                <p key={group.label}>
                  <strong>{group.label}:</strong> {group.items}
                </p>
              ))}
            </Section>

            <Section title="Work Experience">
              {resume.experience.map((job) => (
                <div key={job.company} className="resume-entry">
                  <h3>
                    {job.role} | {job.company}
                  </h3>
                  <p className="resume-meta">
                    {job.location} | {job.period}
                  </p>
                  <Bullets items={job.bullets} />
                </div>
              ))}
            </Section>

            <Section title="Production Projects">
              {resume.projects.map((project) => (
                <div key={project.name} className="resume-entry">
                  <h3>
                    {project.name} | {project.description}
                  </h3>
                  <p className="resume-meta">
                    Live: <a href={project.url}>{displayUrl(project.url)}</a> | Technologies:{" "}
                    {project.stack}
                  </p>
                  <Bullets items={project.bullets} />
                </div>
              ))}
            </Section>

            <Section title="Additional Projects">
              <ul>
                {resume.otherProjects.map((project) => (
                  <li key={project.name}>
                    <strong>{project.name}:</strong> {project.text}
                  </li>
                ))}
              </ul>
            </Section>

            <Section title="Education">
              {education.map((edu) => (
                <p key={edu.degree}>
                  <strong>{edu.degree}</strong> | {edu.institution} |{" "}
                  {edu.period.replace("–", "-")}
                </p>
              ))}
            </Section>

            <Section title="Certifications">
              <ul>
                {certifications.map((cert) => (
                  <li key={cert.title}>
                    {cert.title.replace("—", "-")}, {cert.issuer}
                  </li>
                ))}
              </ul>
            </Section>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}

"use client";

import { useState, type FormEvent } from "react";
import { Check, Copy, Mail, Phone, MessageCircle, Send, Download } from "lucide-react";
import { profile } from "@/data/profile";
import { validateContactForm, type ContactFormValues, type ContactFormErrors } from "@/lib/validators";
import { DarkSectionBackground } from "@/components/background/site-background";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button, ButtonLink } from "@/components/ui/button";

const initialValues: ContactFormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export function Contact() {
  const [values, setValues] = useState<ContactFormValues>(initialValues);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateContactForm(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const body = encodeURIComponent(
      `Hi Ameer,\n\n${values.message}\n\nBest regards,\n${values.name}\n${values.email}`
    );
    const subject = encodeURIComponent(values.subject);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative isolate py-20 sm:py-24 contact-gradient text-dark-ink">
      <DarkSectionBackground />
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Get In Touch"
              title="Have a product, role, or VPS deployment to ship?"
              description="Available for senior full-stack roles, React Native apps, SaaS platforms, and end-to-end deployment on AWS EC2, Hostinger VPS, or Hetzner."
              dark
            />

            <div className="mt-8 space-y-3">
              <div className="flex items-center justify-between gap-3 rounded-xl bg-dark-surface border border-dark-line px-4 py-3.5">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-3 text-sm text-dark-ink hover:text-dark-accent transition-colors min-w-0"
                >
                  <Mail className="h-4 w-4 text-dark-accent shrink-0" />
                  <span className="truncate">{profile.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1 rounded-lg border border-dark-line px-2.5 py-1.5 font-mono text-[11px] text-dark-muted hover:text-dark-ink transition-colors shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-dark-accent" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={profile.phoneHref}
                className="flex items-center gap-3 rounded-xl bg-dark-surface border border-dark-line px-4 py-3.5 text-sm text-dark-ink hover:border-dark-accent/50 transition-colors"
              >
                <Phone className="h-4 w-4 text-dark-accent shrink-0" />
                <span>{profile.phone}</span>
              </a>

              <a
                href={profile.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl bg-dark-surface border border-dark-line px-4 py-3.5 text-sm text-dark-ink hover:border-dark-accent/50 transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-dark-accent shrink-0" />
                <span>Message on WhatsApp</span>
              </a>
            </div>

            <div className="mt-7">
              <ButtonLink href={profile.resumePath} variant="light" size="md" download>
                <Download className="h-4 w-4" />
                <span>Download Resume PDF</span>
              </ButtonLink>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl bg-dark-surface border border-dark-line p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-mono uppercase tracking-wider text-dark-muted mb-2">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={values.name}
                    onChange={(event) =>
                      setValues((prev) => ({ ...prev, name: event.target.value }))
                    }
                    placeholder="Alex Morgan"
                    className="w-full h-11 rounded-xl bg-dark-bg border border-dark-line px-4 text-sm text-dark-ink placeholder:text-dark-muted/60 focus:outline-none focus:border-dark-accent"
                  />
                  {errors.name ? (
                    <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-mono uppercase tracking-wider text-dark-muted mb-2">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={values.email}
                    onChange={(event) =>
                      setValues((prev) => ({ ...prev, email: event.target.value }))
                    }
                    placeholder="you@company.com"
                    className="w-full h-11 rounded-xl bg-dark-bg border border-dark-line px-4 text-sm text-dark-ink placeholder:text-dark-muted/60 focus:outline-none focus:border-dark-accent"
                  />
                  {errors.email ? (
                    <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>
                  ) : null}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-mono uppercase tracking-wider text-dark-muted mb-2">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={values.subject}
                  onChange={(event) =>
                    setValues((prev) => ({ ...prev, subject: event.target.value }))
                  }
                  placeholder="Full-stack web platform / React Native app / VPS deployment"
                  className="w-full h-11 rounded-xl bg-dark-bg border border-dark-line px-4 text-sm text-dark-ink placeholder:text-dark-muted/60 focus:outline-none focus:border-dark-accent"
                />
                {errors.subject ? (
                  <p className="mt-1.5 text-xs text-red-400">{errors.subject}</p>
                ) : null}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-mono uppercase tracking-wider text-dark-muted mb-2">
                  Project or Role Details
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={values.message}
                  onChange={(event) =>
                    setValues((prev) => ({ ...prev, message: event.target.value }))
                  }
                  placeholder="Tell me about the product scope, timeline, or engineering role..."
                  className="w-full rounded-xl bg-dark-bg border border-dark-line px-4 py-3 text-sm text-dark-ink placeholder:text-dark-muted/60 focus:outline-none focus:border-dark-accent resize-y"
                />
                {errors.message ? (
                  <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>
                ) : null}
              </div>

              {submitted ? (
                <p role="status" className="rounded-xl bg-dark-accent/15 border border-dark-accent/30 px-4 py-3 text-sm text-dark-accent">
                  Your mail app should open with the message ready to send. If it doesn&apos;t, your message is still in the form, so you can copy it and send it by email or WhatsApp.
                </p>
              ) : null}

              <Button type="submit" variant="light" size="lg" className="w-full sm:w-auto">
                <Send className="h-4 w-4" />
                <span>Send Message</span>
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

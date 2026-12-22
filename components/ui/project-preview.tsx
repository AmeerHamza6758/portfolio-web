import {
  Globe,
  Lock,
  Calendar,
  Activity,
  Smartphone,
  CheckCircle2,
  MessageSquare,
  QrCode,
  Sparkles,
  Wrench,
  Truck,
  Bell,
  Users,
  Mic,
  Home,
  Layers,
  Building2,
  FileCheck2,
  ShoppingBag,
  Clock,
  SlidersHorizontal,
  Cloud,
  Heart,
  TrendingUp,
} from "lucide-react";
import type { Project } from "@/types/portfolio";

interface ProjectPreviewProps {
  project: Project;
}

export function ProjectPreview({ project }: ProjectPreviewProps) {
  return (
    <div data-theme="light" className="text-ink">
      <PreviewMockup project={project} />
    </div>
  );
}

function PreviewMockup({ project }: ProjectPreviewProps) {
  if (project.previewVariant === "legendehr") {
    return (
      <div className="relative rounded-2xl bg-[#0F2230] p-4 sm:p-6 border border-[#1E3B52] overflow-hidden transition-transform duration-300 group-hover:scale-[1.01]">
        <div className="grid grid-cols-12 gap-3 items-end">
          <div className="col-span-12 sm:col-span-7 rounded-xl bg-white border border-line shadow-xl overflow-hidden">
            <div className="flex items-center justify-between px-3.5 py-2 bg-[#F4F6F8] border-b border-line">
              <div className="flex items-center gap-1.5">
                <Activity className="h-3.5 w-3.5 text-[#145374]" />
                <span className="text-[11px] font-bold text-ink">LegendEHR</span>
              </div>
              <span className="text-[10px] font-mono text-[#145374]">legendehr.com</span>
            </div>
            <div className="p-4 space-y-2.5">
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-lg bg-[#F0F6FA] p-2.5">
                  <p className="text-[9px] font-mono uppercase text-[#145374]">Platform</p>
                  <p className="text-[11px] font-semibold text-ink mt-0.5">Dermatology EHR</p>
                </div>
                <div className="rounded-lg bg-[#F0F6FA] p-2.5">
                  <p className="text-[9px] font-mono uppercase text-[#145374]">Role</p>
                  <p className="text-[11px] font-semibold text-ink mt-0.5">Mobile App Lead</p>
                </div>
              </div>
              <div className="rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] p-2.5 flex items-start gap-2">
                <Sparkles className="h-3.5 w-3.5 text-[#0F5C4D] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[10px] font-bold text-ink">AI Superbill Generator</p>
                  <p className="text-[9px] text-ink-muted">Auto-identifies diagnoses &amp; procedures from visit speech</p>
                </div>
              </div>
              {["Patient Portal & Scheduling", "E-Prescribing & Billing RCM"].map((item) => (
                <div key={item} className="flex items-center gap-2 rounded-md border border-line px-2.5 py-1.5">
                  <CheckCircle2 className="h-3 w-3 text-[#145374] shrink-0" />
                  <span className="text-[10px] font-medium text-ink truncate">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="col-span-12 sm:col-span-5 rounded-2xl bg-[#111518] border-[3px] border-[#2C3A45] p-3 text-white shadow-2xl">
            <div className="mx-auto h-1 w-10 rounded-full bg-white/20 mb-2.5" />
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-bold">Provider App</span>
              <Smartphone className="h-3 w-3 text-[#5CD5F7]" />
            </div>
            <div className="rounded-lg bg-[#162730] border border-[#24404E] p-2.5 mb-2">
              <div className="flex items-center gap-1.5 text-[#13EF93]">
                <Mic className="h-3 w-3" />
                <span className="text-[9px] font-mono">Deepgram Nova-3</span>
              </div>
              <p className="text-[10px] font-semibold mt-1">Live Voice Scribe → AI Superbill</p>
            </div>
            <div className="space-y-1.5 text-[9px]">
              <div className="rounded-md bg-white/8 px-2 py-1.5 flex items-center justify-between">
                <span>TanStack Query</span>
                <span className="font-mono text-[#5CD5F7]">Sync</span>
              </div>
              <div className="rounded-md bg-white/8 px-2 py-1.5 flex items-center justify-between">
                <span>Joi + REST + WS</span>
                <span className="font-mono text-[#42B89D]">Live</span>
              </div>
              <div className="rounded-md bg-white/8 px-2 py-1.5 flex items-center gap-1.5">
                <Bell className="h-2.5 w-2.5 text-[#FFCA28]" />
                <span>Firebase Push Alerts</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.previewVariant === "gisl") {
    return (
      <div className="relative rounded-2xl bg-[#0E1E1B] p-4 sm:p-6 border border-[#1E3B35] overflow-hidden transition-transform duration-300 group-hover:scale-[1.01]">
        <div className="rounded-xl bg-white border border-line shadow-xl overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2.5 bg-[#F4F3EF] border-b border-line">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#D1CEC7]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#D1CEC7]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#D1CEC7]" />
            </div>
            <div className="flex items-center gap-1.5 rounded-md bg-white px-2.5 py-1 text-[10px] font-mono text-ink-muted border border-line max-w-[230px] truncate">
              <Globe className="h-2.5 w-2.5 text-accent shrink-0" />
              <span className="truncate">globalinstituteforsustainableleadership.org</span>
            </div>
            <span className="text-[10px] font-mono text-accent font-medium">LIVE</span>
          </div>
          <div className="p-4 sm:p-5 bg-gradient-to-br from-[#F7FAF9] to-white">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="h-7 w-7 rounded-md bg-[#0F5C4D] text-white flex items-center justify-center font-display text-xs font-bold">
                  G
                </div>
                <div>
                  <p className="text-xs font-bold text-ink leading-none">GISL</p>
                  <p className="text-[9px] text-ink-muted mt-0.5">World Sustainability Forum</p>
                </div>
              </div>
              <div className="hidden sm:flex items-center gap-3 text-[10px] text-ink-muted font-medium">
                <span>Programmes</span>
                <span>Events</span>
                <span>About</span>
                <span className="rounded-full bg-[#0F5C4D] text-white px-2.5 py-1 text-[9px]">Register</span>
              </div>
            </div>
            <div className="rounded-lg bg-[#0F5C4D] p-4 text-white">
              <p className="text-[9px] font-mono uppercase tracking-widest text-[#A7E4D5]">Global Leadership Initiative</p>
              <p className="text-sm sm:text-base font-bold mt-1 leading-snug">
                Leading Today. Sustaining Tomorrow.
              </p>
              <div className="mt-3 grid grid-cols-3 gap-2 text-[10px]">
                <div className="rounded-md bg-white/10 p-2">
                  <p className="font-mono text-[#A7E4D5]">Frontend</p>
                  <p className="font-semibold mt-0.5">Next.js</p>
                </div>
                <div className="rounded-md bg-white/10 p-2">
                  <p className="font-mono text-[#A7E4D5]">API</p>
                  <p className="font-semibold mt-0.5">NestJS</p>
                </div>
                <div className="rounded-md bg-white/10 p-2">
                  <p className="font-mono text-[#A7E4D5]">Hosting</p>
                  <p className="font-semibold mt-0.5">Hostinger</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-3 rounded-xl bg-[#161E21] border border-[#2B3B3F] p-3.5 text-white flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="h-8 w-8 rounded-lg bg-[#0F5C4D]/30 border border-[#42B89D]/40 flex items-center justify-center shrink-0">
              <Lock className="h-3.5 w-3.5 text-[#42B89D]" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold truncate">GISL Admin Portal</p>
              <p className="text-[10px] text-[#9CA5AE] truncate">Applications · Events · Content CMS</p>
            </div>
          </div>
          <span className="shrink-0 rounded-full bg-[#42B89D]/15 text-[#42B89D] border border-[#42B89D]/30 px-2.5 py-1 text-[10px] font-mono">
            React + PG
          </span>
        </div>
      </div>
    );
  }

  if (project.previewVariant === "myusta") {
    return (
      <div className="rounded-2xl bg-[#1F1A14] p-4 sm:p-6 border border-[#3B3024] transition-transform duration-300 group-hover:scale-[1.01]">
        <div className="rounded-xl bg-white border border-line shadow-xl overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2.5 bg-[#FAF8F5] border-b border-line">
            <div className="flex items-center gap-1.5">
              <Globe className="h-3 w-3 text-[#B45309]" />
              <span className="text-[11px] font-mono text-ink-muted">app.myusta.al</span>
            </div>
            <span className="rounded-full bg-[#FEF3C7] text-[#92400E] px-2 py-0.5 text-[10px] font-mono">SQ · EN · i18n</span>
          </div>
          <div className="p-4 sm:p-5 space-y-3">
            <div>
              <p className="text-sm sm:text-base font-bold text-ink">Gjej Profesionistë të Besuar</p>
              <p className="text-[11px] text-ink-muted mt-0.5">Search, post jobs, and chat with verified trades in real time.</p>
            </div>
            <div className="rounded-lg bg-[#FFFBEB] border border-[#FDE68A] p-3 flex items-start gap-2.5">
              <Sparkles className="h-4 w-4 text-[#B45309] shrink-0 mt-0.5" />
              <div>
                <p className="text-[11px] font-semibold text-ink">AI-Assisted Job Post Support</p>
                <p className="text-[10px] text-ink-muted mt-0.5">
                  Improved provider-customer matching accuracy by ~30%.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {["Plumbing", "Electrical", "Carpentry"].map((trade) => (
                <div key={trade} className="rounded-lg border border-line px-2.5 py-2 text-center">
                  <p className="text-[11px] font-semibold text-ink">{trade}</p>
                  <p className="text-[9px] font-mono text-accent mt-0.5">Live WS</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.previewVariant === "learnlocal") {
    return (
      <div className="rounded-2xl bg-[#0D2322] p-4 sm:p-6 border border-[#1B4240] transition-transform duration-300 group-hover:scale-[1.01]">
        <div className="rounded-xl bg-white border border-line shadow-xl overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2.5 bg-[#F2F8F7] border-b border-line">
            <div className="flex items-center gap-1.5">
              <Globe className="h-3 w-3 text-[#0F766E]" />
              <span className="text-[11px] font-mono text-ink-muted">learnlocal.app</span>
            </div>
            <span className="rounded-full bg-[#CCFBF1] text-[#0F766E] px-2 py-0.5 text-[10px] font-mono">100+ Users</span>
          </div>
          <div className="p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm sm:text-base font-bold text-ink">Learn Local Events</p>
                <p className="text-[11px] text-ink-muted">Multi-role scheduling &amp; subscription engine</p>
              </div>
              <Calendar className="h-5 w-5 text-[#0F766E]" />
            </div>
            <div className="grid grid-cols-3 gap-2">
              {["Hosts", "Attendees", "Ambassadors"].map((role) => (
                <div key={role} className="rounded-lg bg-[#F0FDFA] border border-[#CCFBF1] p-2.5 text-center">
                  <Users className="h-3.5 w-3.5 text-[#0F766E] mx-auto mb-1" />
                  <p className="text-[10px] font-semibold text-ink">{role}</p>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-lg border border-line px-3 py-2 flex items-center gap-2 text-[10px] font-medium text-ink">
                <Bell className="h-3.5 w-3.5 text-[#0F766E] shrink-0" />
                <span>In-app &amp; Email Alerts</span>
              </div>
              <div className="rounded-lg border border-line px-3 py-2 flex items-center gap-2 text-[10px] font-medium text-ink">
                <Calendar className="h-3.5 w-3.5 text-[#1A73E8] shrink-0" />
                <span>Google Calendar Sync</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.previewVariant === "inventoryhq") {
    return (
      <div className="rounded-2xl bg-[#0F1B33] p-4 sm:p-6 border border-[#1E335C] transition-transform duration-300 group-hover:scale-[1.01]">
        <div className="rounded-xl bg-white border border-line shadow-xl overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2.5 bg-[#F4F6FB] border-b border-line">
            <div className="flex items-center gap-1.5">
              <Globe className="h-3 w-3 text-[#1D4ED8]" />
              <span className="text-[11px] font-mono text-ink-muted">inventory-hq.com</span>
            </div>
            <span className="rounded-full bg-[#DBEAFE] text-[#1D4ED8] px-2 py-0.5 text-[10px] font-mono">Angular + Nest</span>
          </div>
          <div className="p-4 sm:p-5 space-y-3">
            <div>
              <p className="text-sm sm:text-base font-bold text-ink">Contractor Inventory &amp; Equipment</p>
              <p className="text-[11px] text-ink-muted mt-0.5">Track tools, truck stock, and job materials in real time.</p>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-lg bg-[#EFF6FF] border border-[#DBEAFE] p-3">
                <div className="flex items-center gap-1.5 text-[#1D4ED8]">
                  <Wrench className="h-3.5 w-3.5" />
                  <span className="text-[10px] font-mono uppercase">Custody</span>
                </div>
                <p className="text-xs font-semibold text-ink mt-1">Tool Tracking</p>
              </div>
              <div className="rounded-lg bg-[#EFF6FF] border border-[#DBEAFE] p-3">
                <div className="flex items-center gap-1.5 text-[#1D4ED8]">
                  <Truck className="h-3.5 w-3.5" />
                  <span className="text-[10px] font-mono uppercase">Field Ops</span>
                </div>
                <p className="text-xs font-semibold text-ink mt-1">Truck Stock</p>
              </div>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-[#F4F6FB] px-3 py-2 text-[10px]">
              <span className="text-ink-muted">Automated Alerts &amp; Reports</span>
              <span className="font-mono font-medium text-[#1D4ED8]">PostgreSQL · TypeORM</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.previewVariant === "gharplans") {
    return (
      <div className="rounded-2xl bg-[#192310] p-4 sm:p-6 border border-[#31441F] transition-transform duration-300 group-hover:scale-[1.01]">
        <div className="rounded-xl bg-white border border-line shadow-xl overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2.5 bg-[#F6F8F3] border-b border-line">
            <div className="flex items-center gap-1.5">
              <Globe className="h-3 w-3 text-[#3F6212]" />
              <span className="text-[11px] font-mono text-ink-muted">gharplans.pk</span>
            </div>
            <span className="rounded-full bg-[#ECFCCB] text-[#3F6212] px-2 py-0.5 text-[10px] font-mono">LIVE</span>
          </div>
          <div className="p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm sm:text-base font-bold text-ink">GharPlans Construction</p>
                <p className="text-[11px] text-ink-muted">House architecture, plans &amp; material store</p>
              </div>
              <Home className="h-5 w-5 text-[#3F6212]" />
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: "Floor Plans", icon: Building2 },
                { label: "Home Build", icon: Home },
                { label: "Materials", icon: ShoppingBag },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="rounded-lg bg-[#F7FEE7] border border-[#D9F99D] p-2.5 text-center">
                    <Icon className="h-3.5 w-3.5 text-[#3F6212] mx-auto mb-1" />
                    <p className="text-[10px] font-semibold text-ink">{item.label}</p>
                  </div>
                );
              })}
            </div>
            <div className="flex items-center justify-between rounded-lg bg-[#F6F8F3] px-3 py-2 text-[10px]">
              <span className="text-ink-muted">Search &amp; Faceted Filtering</span>
              <span className="font-mono font-medium text-[#3F6212]">Next.js · NestJS · PG</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.previewVariant === "horizonxt") {
    return (
      <div className="rounded-2xl bg-[#0B2020] p-4 sm:p-6 border border-[#183E3D] transition-transform duration-300 group-hover:scale-[1.01]">
        <div className="rounded-xl bg-white border border-line shadow-xl overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2.5 bg-[#F2F7F7] border-b border-line">
            <div className="flex items-center gap-1.5">
              <Globe className="h-3 w-3 text-[#0F766E]" />
              <span className="text-[11px] font-mono text-ink-muted">horizonxt.tech</span>
            </div>
            <span className="rounded-full bg-[#CCFBF1] text-[#0F766E] px-2 py-0.5 text-[10px] font-mono">i18n · LIVE</span>
          </div>
          <div className="p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm sm:text-base font-bold text-ink">horizoNXT Digital</p>
                <p className="text-[11px] text-ink-muted">Digital transformations built with vision</p>
              </div>
              <Layers className="h-5 w-5 text-[#0F766E]" />
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: "AI Solutions", icon: Sparkles },
                { label: "Cloud Infra", icon: Cloud },
                { label: "Platforms", icon: Layers },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="rounded-lg bg-[#F0FDFA] border border-[#CCFBF1] p-2.5 text-center">
                    <Icon className="h-3.5 w-3.5 text-[#0F766E] mx-auto mb-1" />
                    <p className="text-[10px] font-semibold text-ink">{item.label}</p>
                  </div>
                );
              })}
            </div>
            <div className="flex items-center justify-between rounded-lg bg-[#F2F7F7] px-3 py-2 text-[10px]">
              <span className="text-ink-muted">Multilingual Corporate Web</span>
              <span className="font-mono font-medium text-[#0F766E]">Next.js · Zustand · TS</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.previewVariant === "successpulse") {
    return (
      <div className="rounded-2xl bg-[#0D211D] p-4 sm:p-6 border border-[#1B3F38] transition-transform duration-300 group-hover:scale-[1.01]">
        <div className="rounded-xl bg-white border border-line shadow-xl overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2 bg-[#F2F8F6] border-b border-line">
            <div className="flex items-center gap-1.5">
              <Globe className="h-3 w-3 text-[#0F5C4D]" />
              <span className="text-[10px] font-mono text-ink-muted">success-pulse.com</span>
            </div>
            <span className="rounded-full bg-[#DCFCE7] text-[#166534] px-2 py-0.5 text-[9px] font-mono">LIVE</span>
          </div>
          <div className="p-4 space-y-2.5">
            <div className="flex items-center gap-2 text-[11px] font-semibold text-ink">
              <TrendingUp className="h-3.5 w-3.5 text-[#0F5C4D]" />
              <span>SuccessPulse Portal</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-md bg-[#F0FDF4] border border-[#BBF7D0] p-2 text-center">
                <p className="text-[10px] font-semibold text-[#166534]">Secure Login</p>
              </div>
              <div className="rounded-md bg-[#F0FDF4] border border-[#BBF7D0] p-2 text-center">
                <p className="text-[10px] font-semibold text-[#166534]">Web Workspace</p>
              </div>
            </div>
            <div className="rounded-md border border-line px-2.5 py-1.5 text-[10px] text-ink-muted flex justify-between">
              <span>Authenticated SaaS</span>
              <span className="font-mono text-[#0F5C4D]">REST · JWT</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.previewVariant === "muslimspouse") {
    return (
      <div className="rounded-2xl bg-[#0D231C] p-4 sm:p-6 border border-[#1B4235] transition-transform duration-300 group-hover:scale-[1.01]">
        <div className="rounded-xl bg-white border border-line shadow-xl overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2 bg-[#F2F9F6] border-b border-line">
            <span className="text-xs font-bold text-ink">Muslim Spouse</span>
            <span className="text-[10px] font-mono text-[#047857]">Pakistan</span>
          </div>
          <div className="p-4 space-y-2.5">
            <div className="flex items-center gap-2 text-[11px] font-semibold text-ink">
              <Heart className="h-3.5 w-3.5 text-[#047857]" />
              <span>Matrimonial &amp; Match Discovery</span>
            </div>
            <div className="grid grid-cols-3 gap-1.5 text-center text-[9px] font-medium">
              <div className="rounded-md bg-[#ECFDF5] text-[#065F46] py-2">Profiles</div>
              <div className="rounded-md bg-[#ECFDF5] text-[#065F46] py-2">Preferences</div>
              <div className="rounded-md bg-[#ECFDF5] text-[#065F46] py-2">Privacy</div>
            </div>
            <div className="rounded-md border border-line px-2.5 py-1.5 text-[10px] text-ink-muted flex justify-between">
              <span>Verified Match Flow</span>
              <span className="font-mono text-[#047857]">Next.js · PG</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.previewVariant === "glohub") {
    return (
      <div className="rounded-2xl bg-[#0D2126] p-4 sm:p-6 border border-[#1B3F47] transition-transform duration-300 group-hover:scale-[1.01]">
        <div className="rounded-xl bg-white border border-line shadow-xl overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2 bg-[#F2F8F9] border-b border-line">
            <span className="text-xs font-bold text-ink">GloHub Platform</span>
            <span className="text-[10px] font-mono text-[#0E7490]">Monorepo</span>
          </div>
          <div className="p-4 space-y-2.5">
            <div className="grid grid-cols-4 gap-1.5">
              {["Admin", "Clinics", "Barbers", "Patients"].map((role) => (
                <div key={role} className="rounded-md bg-[#ECFEFF] border border-[#CFFAFE] px-1.5 py-2 text-center">
                  <p className="text-[9px] font-semibold text-[#155E75]">{role}</p>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg border border-line p-2 flex items-center gap-2">
                <QrCode className="h-3.5 w-3.5 text-[#0E7490] shrink-0" />
                <span className="text-[10px] font-medium text-ink">QR Onboarding</span>
              </div>
              <div className="rounded-lg border border-line p-2 flex items-center gap-2">
                <MessageSquare className="h-3.5 w-3.5 text-[#0F5C4D] shrink-0" />
                <span className="text-[10px] font-medium text-ink">Live Chat &amp; Video</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.previewVariant === "finchoice") {
    return (
      <div className="rounded-2xl bg-[#101E33] p-4 sm:p-6 border border-[#1E3659] transition-transform duration-300 group-hover:scale-[1.01]">
        <div className="rounded-xl bg-white border border-line shadow-xl overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2 bg-[#F4F6FA] border-b border-line">
            <span className="text-xs font-bold text-ink">FinChoice</span>
            <span className="text-[10px] font-mono text-[#1E3A5F]">i18n · Wizard</span>
          </div>
          <div className="p-4 space-y-2.5">
            <div className="flex items-center gap-2 text-[11px] font-semibold text-ink">
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#1E3A5F]" />
              <span>Multi-Step Insurance Quote Flow</span>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {["1. Profile", "2. Coverage", "3. Compare"].map((step, idx) => (
                <div
                  key={step}
                  className={`rounded-md px-2 py-1.5 text-center text-[9px] font-mono ${
                    idx === 2
                      ? "bg-[#1E3A5F] text-white"
                      : "bg-[#EFF3F8] text-[#1E3A5F]"
                  }`}
                >
                  {step}
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between rounded-md border border-line px-2.5 py-1.5 text-[10px] text-ink-muted">
              <span>Persistent Client State</span>
              <span className="font-mono text-[#1E3A5F]">Redux · REST</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.previewVariant === "propermit") {
    return (
      <div className="rounded-2xl bg-[#1A2029] p-4 sm:p-6 border border-[#2D3644] transition-transform duration-300 group-hover:scale-[1.01]">
        <div className="rounded-xl bg-white border border-line shadow-xl overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2 bg-[#F5F6F8] border-b border-line">
            <span className="text-xs font-bold text-ink">ProPermit</span>
            <span className="text-[10px] font-mono text-[#475569]">Prisma · Jest</span>
          </div>
          <div className="p-4 space-y-2">
            <div className="flex items-center gap-2 text-[11px] font-semibold text-ink mb-2">
              <FileCheck2 className="h-3.5 w-3.5 text-[#475569]" />
              <span>Multi-Stage Approval Queue</span>
            </div>
            {["Submission & Document Upload", "Review & Status Tracking"].map((item) => (
              <div key={item} className="flex items-center gap-2 rounded-md bg-[#F8FAFC] border border-line px-2.5 py-1.5">
                <CheckCircle2 className="h-3 w-3 text-accent shrink-0" />
                <span className="text-[10px] font-medium text-ink">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (project.previewVariant === "ahm") {
    return (
      <div className="rounded-2xl bg-[#26160C] p-4 sm:p-6 border border-[#452817] transition-transform duration-300 group-hover:scale-[1.01]">
        <div className="rounded-xl bg-white border border-line shadow-xl overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2 bg-[#FAF6F2] border-b border-line">
            <span className="text-xs font-bold text-ink">AHM Fragrances</span>
            <span className="text-[10px] font-mono text-[#78350F]">MERN + JWT</span>
          </div>
          <div className="p-4 space-y-2.5">
            <div className="flex items-center gap-2 text-[11px] font-semibold text-ink">
              <ShoppingBag className="h-3.5 w-3.5 text-[#78350F]" />
              <span>E-Commerce Storefront &amp; Orders</span>
            </div>
            <div className="grid grid-cols-3 gap-1.5 text-center text-[9px] font-medium">
              <div className="rounded-md bg-[#FEF3C7] text-[#78350F] py-2">Catalog</div>
              <div className="rounded-md bg-[#FEF3C7] text-[#78350F] py-2">Cart Flow</div>
              <div className="rounded-md bg-[#FEF3C7] text-[#78350F] py-2">Order Status</div>
            </div>
            <div className="rounded-md border border-line px-2.5 py-1.5 text-[10px] text-ink-muted flex justify-between">
              <span>Auth &amp; Roles</span>
              <span className="font-mono text-[#78350F]">MongoDB · Express</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.previewVariant === "lotuspro") {
    return (
      <div className="rounded-2xl bg-[#0B261C] p-4 sm:p-6 border border-[#174A37] transition-transform duration-300 group-hover:scale-[1.01]">
        <div className="rounded-xl bg-white border border-line shadow-xl overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2 bg-[#F2F9F6] border-b border-line">
            <span className="text-xs font-bold text-ink">Lotus Pro</span>
            <span className="text-[10px] font-mono text-[#047857]">Ant Design</span>
          </div>
          <div className="p-4 space-y-2.5">
            <div className="flex items-center gap-2 text-[11px] font-semibold text-ink">
              <Clock className="h-3.5 w-3.5 text-[#047857]" />
              <span>Appointment &amp; Service Booking</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-md bg-[#ECFDF5] border border-[#A7F3D0] p-2 text-center">
                <p className="text-[10px] font-semibold text-[#065F46]">Provider Profiles</p>
              </div>
              <div className="rounded-md bg-[#ECFDF5] border border-[#A7F3D0] p-2 text-center">
                <p className="text-[10px] font-semibold text-[#065F46]">Scheduling Flow</p>
              </div>
            </div>
            <div className="rounded-md border border-line px-2.5 py-1.5 text-[10px] text-ink-muted flex justify-between">
              <span>Notifications</span>
              <span className="font-mono text-[#047857]">NestJS · PostgreSQL</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-dark-bg p-6 border border-dark-line text-dark-ink">
      <p className="font-mono text-xs text-dark-accent uppercase">{project.category}</p>
      <p className="mt-2 text-2xl font-bold">{project.title}</p>
      <p className="mt-1 text-sm text-dark-muted">{project.subtitle}</p>
    </div>
  );
}

import type { MobileAppItem } from "@/types/portfolio";

export const mobileApps: MobileAppItem[] = [
  {
    id: "glohub-mobile",
    number: "01",
    name: "GloHub",
    subtitle: "Medical Tourism Onboarding & Patient App",
    role: "React Native & Full-Stack Developer",
    platform: "iOS & Android",
    accentColor: "#22D3EE",
    description:
      "Companion React Native mobile application for the GloHub medical tourism platform, enabling patients to scan a barcode from the web portal and seamlessly complete onboarding and registration on mobile.",
    highlights: [
      "QR / barcode scan handoff from web portal into native mobile onboarding.",
      "Connected to GloHub's pnpm monorepo and microservices backend.",
      "Supports patient registration flows aligned with the 4-role CRM ecosystem.",
    ],
    stack: ["React Native", "TypeScript", "REST API", "QR / Barcode", "Node.js"],
    caseStudySlug: "glohub",
    screenBadge: "Patient Onboarding",
    screenItems: [
      { label: "Registration", value: "Barcode Scan" },
      { label: "Backend", value: "Microservices" },
      { label: "Sync", value: "Web ↔ Mobile" },
    ],
  },
  {
    id: "myusta-mobile",
    number: "02",
    name: "myUSta",
    subtitle: "Skilled Trades Marketplace Mobile Experience",
    role: "Mobile & Full-Stack Developer",
    platform: "iOS & Android",
    accentColor: "#F59E0B",
    description:
      "Mobile experience extending the myUSta marketplace for connecting customers and verified professionals across Albania — built for responsive job posting, real-time messaging, and bilingual usability.",
    highlights: [
      "Extends marketplace job posting, matching, and contract workflows to mobile users.",
      "Supports real-time WebSocket updates and bilingual (SQ / EN) experiences.",
      "Built for fast discovery of verified plumbers, electricians, and tradespeople.",
    ],
    stack: ["React Native", "TypeScript", "WebSockets", "i18n", "REST API"],
    liveUrl: "https://app.myusta.al/",
    caseStudySlug: "myusta",
    screenBadge: "Live Marketplace",
    screenItems: [
      { label: "Languages", value: "SQ / EN" },
      { label: "Messaging", value: "WebSockets" },
      { label: "Matching", value: "AI-Assisted" },
    ],
  },
  {
    id: "legendehr-provider-mobile",
    number: "03",
    name: "LegendEHR (Provider App)",
    subtitle: "AI Voice Scribe & Superbill Clinical Mobile App",
    role: "Mobile App Lead (Built from Scratch)",
    platform: "iOS & Android",
    accentColor: "#42B89D",
    description:
      "Built from scratch as Mobile App Lead using React Native and TypeScript — powering dermatology providers with real-time voice transcription, AI-generated superbills, instant push alerts, and resilient clinical state syncing.",
    highlights: [
      "Architected from scratch with TanStack Query caching and strict Joi validation.",
      "Integrates Deepgram Nova-3 speech-to-text with an AI model that identifies diagnoses and procedures to generate superbills.",
      "Real-time WebSockets, REST APIs, and Firebase Cloud Messaging (FCM) push notifications.",
    ],
    stack: [
      "React Native",
      "TypeScript",
      "TanStack Query",
      "Joi",
      "Deepgram Nova-3",
      "AI Superbill",
      "WebSockets",
      "Firebase FCM",
    ],
    liveUrl: "https://legendehr.com/",
    caseStudySlug: "legendehr",
    screenBadge: "Lead Build · AI Clinical",
    screenItems: [
      { label: "Voice Model", value: "Deepgram Nova-3" },
      { label: "AI Output", value: "Auto Superbill" },
      { label: "State & Alerts", value: "TanStack · FCM" },
    ],
  },
];

import type { ServiceItem, ApproachStep } from "@/types/portfolio";

export const services: ServiceItem[] = [
  {
    number: "01",
    title: "Full-Stack Web & SaaS Systems",
    description:
      "End-to-end engineering for marketplaces, multi-role CRMs, admin portals, and custom business platforms designed for real scale and clean maintainability.",
    deliverables: ["Next.js & React.js", "NestJS & Express APIs", "PostgreSQL / MongoDB", "RBAC & Admin Panels"],
    icon: "layers",
  },
  {
    number: "02",
    title: "Mobile App Leadership (React Native)",
    description:
      "End-to-end iOS and Android apps built from scratch as Mobile Lead — featuring TanStack Query, Joi validation, WebSockets, Firebase notifications, and voice AI.",
    deliverables: ["React Native & TypeScript", "TanStack Query & Joi", "Deepgram Nova-3 AI", "Firebase FCM"],
    icon: "smartphone",
  },
  {
    number: "03",
    title: "AI Integrations & Automation",
    description:
      "Practical AI features embedded directly into product workflows — AI-assisted job matching, prompt engineering, and MCP Server Figma-to-code automation.",
    deliverables: ["AI-Assisted Workflows", "MCP Server Automation", "Prompt Engineering", "Stripe & Third-Party APIs"],
    icon: "sparkles",
  },
  {
    number: "04",
    title: "Cloud Deployment & DevOps",
    description:
      "Complete design-to-deployment delivery: Linux server setup, NGINX reverse proxies, SSL/TLS, custom domains, and automated CI/CD pipelines across major clouds.",
    deliverables: ["AWS EC2", "Hostinger VPS", "Hetzner Cloud", "NGINX, SSL & GitLab CI/CD"],
    icon: "server",
  },
];

export const approachSteps: ApproachStep[] = [
  {
    step: "01",
    title: "Architecture & Data Modeling",
    description:
      "Translate product requirements into clean ERD schemas, role boundaries, API contracts, and modular repo structure before shipping the first screen.",
    metric: "100%",
    metricLabel: "RBAC-first APIs",
  },
  {
    step: "02",
    title: "UI, Mobile & API Engineering",
    description:
      "Deliver pixel-accurate web and React Native interfaces connected to strongly typed NestJS or Express APIs, accelerating scaffolding with MCP workflows.",
    metric: "~30%",
    metricLabel: "Faster UI scaffolding",
  },
  {
    step: "03",
    title: "Optimization & Real-Time Scale",
    description:
      "Profile queries, add strategic database indexing, reduce unnecessary renders, and engineer WebSocket channels for low-latency live experiences.",
    metric: "~35%",
    metricLabel: "Faster API responses",
  },
  {
    step: "04",
    title: "Cloud Launch & Handover",
    description:
      "Provision AWS EC2, Hostinger VPS, or Hetzner servers with NGINX, SSL/TLS, custom domains, automated pipelines, and clean documentation.",
    metric: "90+",
    metricLabel: "Lighthouse scores",
  },
];

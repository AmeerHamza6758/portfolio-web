import type { Project, ProjectCategory } from "@/types/portfolio";

export const projectCategories: ProjectCategory[] = [
  "All",
  "Full-Stack",
  "SaaS / CRM",
  "Healthcare",
  "Mobile",
  "E-Commerce",
  "Web / Platform",
];

export const projects: Project[] = [
  {
    slug: "legendehr",
    title: "LegendEHR & LegendEHR Provider App",
    subtitle: "Dermatology EHR Platform & AI-Powered React Native Mobile App",
    category: "Healthcare",
    tags: ["Healthcare", "Mobile", "Full-Stack", "SaaS / CRM"],
    summary:
      "Leading the LegendEHR Provider mobile app built from scratch in React Native + TypeScript with TanStack Query, Joi validation, REST APIs, WebSockets, Deepgram Nova-3 voice AI, AI superbill generation, and Firebase push notifications — alongside full-stack web engineering.",
    description:
      "LegendEHR is a specialized Electronic Health Record platform built for dermatology practices covering customizable templates, patient portals, scheduling, e-prescribing, insurance verification, billing, and practice dashboards. Serving as Mobile App Lead, I built the LegendEHR Provider mobile application from scratch using React Native and TypeScript — integrating TanStack Query for server-state management, Joi schema validation, REST APIs, real-time WebSockets, Firebase Cloud Messaging for notifications, Deepgram Nova-3 speech-to-text, and an AI model that identifies diagnoses and procedures to automatically generate clinical superbills. I also contribute full-stack across the LegendEHR web platform.",
    role: "Mobile App Lead & Full-Stack Developer",
    timeline: "Current · Production",
    featured: true,
    previewVariant: "legendehr",
    accentColor: "#145374",
    stack: [
      "React Native",
      "TypeScript",
      "TanStack Query",
      "Joi",
      "REST API",
      "WebSockets",
      "Deepgram Nova-3",
      "AI Superbill",
      "Firebase (FCM)",
      "Next.js",
      "PostgreSQL",
    ],
    highlights: [
      "Built the LegendEHR Provider mobile app from scratch as Mobile App Lead using React Native and TypeScript.",
      "Implemented TanStack Query caching/sync and Joi runtime validation across forms and REST API payloads.",
      "Integrated Deepgram Nova-3 voice transcription with an AI superbill model identifying diagnoses and procedures automatically.",
      "Added real-time WebSocket updates and Firebase Cloud Messaging (FCM) push notifications for clinical workflows.",
      "Engineered full-stack features across the dermatology EHR web platform including scheduling, templates, and portals.",
    ],
    metrics: [
      { label: "Leadership", value: "Mobile Lead" },
      { label: "Voice AI", value: "Deepgram Nova-3" },
      { label: "Automation", value: "AI Superbill" },
    ],
    links: [
      {
        label: "Live Platform",
        url: "https://legendehr.com/",
        type: "live",
      },
    ],
    deployment: "Production Web & React Native Mobile App",
  },
  {
    slug: "gisl-sustainability-forum",
    title: "GISL — Global Institute for Sustainable Leadership",
    subtitle: "End-to-End Leadership Forum Platform & Admin Portal",
    category: "Full-Stack",
    tags: ["Full-Stack", "Web / Platform", "SaaS / CRM"],
    summary:
      "Complete sustainability leadership ecosystem delivered from UI design to production Hostinger VPS deployment: Next.js public portal, NestJS + PostgreSQL backend, and dedicated React admin dashboard.",
    description:
      "The Global Institute for Sustainable Leadership (GISL) empowers emerging leaders through international sustainability forums, programmes, and collaborative initiatives. I handled the entire project lifecycle from design to deployment — building the responsive Next.js public website, engineering a separate role-protected React.js admin portal for applications, events, and CMS content, developing the NestJS and PostgreSQL backend API, and deploying the full stack on Hostinger VPS with NGINX and SSL/TLS.",
    role: "End-to-End Full-Stack Developer & DevOps Engineer",
    timeline: "Design to Production",
    featured: true,
    previewVariant: "gisl",
    accentColor: "#0F5C4D",
    stack: ["Next.js", "Tailwind CSS", "React.js", "NestJS", "PostgreSQL", "Hostinger VPS", "NGINX", "SSL/TLS"],
    highlights: [
      "Designed and built the responsive Next.js public portal for global sustainability forums and programmes.",
      "Engineered a separate React.js + Tailwind CSS admin dashboard to manage applications, events, and website content.",
      "Architected RESTful backend services using NestJS and PostgreSQL with clean relational schema design.",
      "Configured and deployed the complete stack on Hostinger VPS with custom domains, NGINX reverse proxy, and SSL/TLS.",
    ],
    metrics: [
      { label: "Delivery Scope", value: "Design → Deploy" },
      { label: "Applications", value: "2 Apps + API" },
      { label: "Hosting", value: "Hostinger VPS" },
    ],
    links: [
      {
        label: "Live Website",
        url: "http://globalinstituteforsustainableleadership.org/",
        type: "live",
      },
      {
        label: "Admin Portal",
        url: "https://admin.globalinstituteforsustainableleadership.org/",
        type: "admin",
      },
    ],
    deployment: "Hostinger VPS · NGINX · SSL/TLS",
  },
  {
    slug: "myusta",
    title: "myUSta",
    subtitle: "AI-Assisted Skilled Services Marketplace",
    category: "SaaS / CRM",
    tags: ["SaaS / CRM", "Full-Stack"],
    summary:
      "Bilingual marketplace (app.myusta.al) connecting customers with verified trades professionals using real-time WebSockets, i18n, and AI-assisted job post matching.",
    description:
      "myUSta is a live skilled-services marketplace connecting homeowners and businesses with verified plumbers, electricians, and carpenters. I architected the full-stack frontend and workflow integration covering job posting, contracts, provider matching, real-time messaging, proof-of-work submission, bilingual i18n (Albanian and English), and AI-assisted job post prompts that boosted provider-customer matching accuracy by ~30%.",
    role: "Full-Stack Developer",
    timeline: "Production Release",
    featured: true,
    previewVariant: "myusta",
    accentColor: "#B45309",
    stack: ["Next.js", "TypeScript", "Redux Toolkit", "Tailwind CSS", "WebSocket", "i18n"],
    highlights: [
      "Architected job posting, contract workflows, provider matching, and proof-of-work submission flows.",
      "Implemented bilingual multilingual UI (i18n) supporting Albanian and English users.",
      "Integrated AI-assisted job post support improving matching accuracy by approximately 30%.",
      "Built responsive, SEO-structured pages using semantic HTML and Next.js metadata patterns.",
    ],
    metrics: [
      { label: "Matching Gain", value: "+30%" },
      { label: "Languages", value: "SQ / EN (i18n)" },
      { label: "Updates", value: "Real-Time WS" },
    ],
    links: [
      {
        label: "Live Platform",
        url: "https://app.myusta.al/",
        type: "live",
      },
    ],
    deployment: "Production Web App · Real-Time WebSockets",
  },
  {
    slug: "learn-local",
    title: "Learn Local",
    subtitle: "Multi-Role Event Management Platform",
    category: "Full-Stack",
    tags: ["Full-Stack", "SaaS / CRM"],
    summary:
      "Live event management platform (learnlocal.app) for Hosts, Attendees, and Ambassadors powered by Next.js, NestJS, TypeORM, PostgreSQL, and Google Calendar sync.",
    description:
      "Learn Local is a multi-role event management platform connecting Hosts, Attendees, and Ambassadors through tailored dashboards and role-based permissions. I engineered the event subscription engine, automated in-app and email notifications, Google Calendar API integration, and optimized NestJS RESTful APIs with TypeORM and PostgreSQL supporting 100+ concurrent users.",
    role: "Full-Stack Developer",
    timeline: "Production Platform",
    featured: true,
    previewVariant: "learnlocal",
    accentColor: "#0F766E",
    stack: ["Next.js", "Node.js", "NestJS", "PostgreSQL", "TypeORM", "Redux Toolkit", "Tailwind CSS", "Google Calendar API"],
    highlights: [
      "Built distinct dashboards and RBAC permissions for Hosts, Attendees, and Ambassadors.",
      "Developed the event subscription engine with automated in-app and email notifications.",
      "Integrated Google Calendar API and optimized NestJS + PostgreSQL queries supporting 100+ concurrent users.",
    ],
    metrics: [
      { label: "Concurrency", value: "100+ Users" },
      { label: "User Roles", value: "3 Portals" },
      { label: "Sync", value: "Google Calendar" },
    ],
    links: [
      {
        label: "Live Platform",
        url: "https://learnlocal.app/",
        type: "live",
      },
    ],
    deployment: "Production Web App · NestJS + PostgreSQL",
  },
  {
    slug: "inventoryhq",
    title: "InventoryHQ",
    subtitle: "Contractor Inventory & Equipment Tracking SaaS",
    category: "SaaS / CRM",
    tags: ["SaaS / CRM", "Full-Stack"],
    summary:
      "Contractor inventory and equipment tracking SaaS (inventory-hq.com) built with Angular, NestJS, PostgreSQL, and TypeORM for tools, truck stock, and job materials.",
    description:
      "InventoryHQ is a SaaS platform enabling contractors and field crews to track equipment, truck stock, and materials from phone or desktop. I contributed full-stack features across Angular, NestJS, PostgreSQL, and TypeORM — covering real-time stock tracking, tool custody visibility, per-job material consumption, automated low-stock alerts, and operational reporting dashboards.",
    role: "Full-Stack Developer",
    timeline: "Production SaaS",
    featured: true,
    previewVariant: "inventoryhq",
    accentColor: "#1D4ED8",
    stack: ["Angular", "CSS3", "Node.js", "NestJS", "PostgreSQL", "TypeORM"],
    highlights: [
      "Real-time tracking for equipment, truck stock, tool custody, and per-job material usage.",
      "Automated low-stock alerting workflows preventing field crew shortages.",
      "Reporting dashboards powered by relational PostgreSQL queries and TypeORM.",
    ],
    metrics: [
      { label: "Focus", value: "Tools & Stock" },
      { label: "Frontend", value: "Angular" },
      { label: "Backend", value: "NestJS + PG" },
    ],
    links: [
      {
        label: "Live Platform",
        url: "https://inventory-hq.com/",
        type: "live",
      },
    ],
    deployment: "Production SaaS · Angular + NestJS",
  },
  {
    slug: "gharplans",
    title: "GharPlans",
    subtitle: "House Construction, Design & Building Material Platform",
    category: "Full-Stack",
    tags: ["Full-Stack", "Web / Platform", "E-Commerce"],
    summary:
      "Live construction services, architectural floor plan, and building materials platform in Pakistan built with Next.js, Tailwind CSS, NestJS, PostgreSQL, and TypeScript.",
    description:
      "GharPlans (gharplans.pk) combines house architecture design, end-to-end home construction services, and a building materials storefront. I worked full-stack building floor plan discovery, multi-criteria search and filtering, and backend service integration with Next.js, NestJS, TypeScript, and PostgreSQL.",
    role: "Full-Stack Developer",
    timeline: "Production Platform",
    featured: true,
    previewVariant: "gharplans",
    accentColor: "#3F6212",
    stack: ["Next.js", "Tailwind CSS", "Node.js", "NestJS", "PostgreSQL", "TypeScript"],
    highlights: [
      "Architectural floor plan browsing and property search with advanced filtering.",
      "Integrated construction service flows and building materials storefront.",
      "Strongly typed full-stack architecture using Next.js, NestJS, and PostgreSQL.",
    ],
    metrics: [
      { label: "Market", value: "Pakistan" },
      { label: "Stack", value: "Next + NestJS" },
    ],
    links: [
      {
        label: "Live Website",
        url: "https://gharplans.pk/",
        type: "live",
      },
    ],
    deployment: "Production Web Platform",
  },
  {
    slug: "horizonxt",
    title: "horizoNXT",
    subtitle: "Digital Transformations & Technology Services Platform",
    category: "Web / Platform",
    tags: ["Web / Platform"],
    summary:
      "Multilingual corporate platform (horizonxt.tech) showcasing tailored AI solutions, scalable web platforms, cloud infrastructure, and digital transformation services.",
    description:
      "horizoNXT is a technology services firm delivering tailored AI solutions, scalable web platforms, cloud infrastructure, and data analytics. I developed the responsive multilingual corporate site using Next.js, Tailwind CSS, Zustand, TypeScript, and i18n with clean SEO semantics and fast page loads.",
    role: "Frontend Developer",
    timeline: "Production Website",
    featured: true,
    previewVariant: "horizonxt",
    accentColor: "#0F766E",
    stack: ["Next.js", "Tailwind CSS", "Zustand", "i18n", "TypeScript"],
    highlights: [
      "Multilingual corporate website structured for high performance and SEO.",
      "Clean state management with Zustand and responsive Tailwind CSS layouts.",
    ],
    metrics: [
      { label: "i18n", value: "Multilingual" },
      { label: "Focus", value: "AI & Cloud" },
    ],
    links: [
      {
        label: "Live Website",
        url: "https://horizonxt.tech/",
        type: "live",
      },
    ],
    deployment: "Production Corporate Site",
  },
  {
    slug: "success-pulse",
    title: "SuccessPulse",
    subtitle: "Authenticated SaaS Web Platform & Operations Portal",
    category: "SaaS / CRM",
    tags: ["SaaS / CRM", "Full-Stack", "Web / Platform"],
    summary:
      "Live web platform portal (success-pulse.com) featuring authenticated workspace access, responsive user interface, and production deployment.",
    description:
      "SuccessPulse is a live web application accessible via an authenticated portal at success-pulse.com/login. Contributed to full-stack engineering, secure login workflows, responsive UI architecture, and production web delivery.",
    role: "Full-Stack Developer",
    timeline: "Production Web App",
    featured: false,
    previewVariant: "successpulse",
    accentColor: "#0F5C4D",
    stack: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "REST API", "JWT Auth"],
    highlights: [
      "Delivered authenticated portal experience at success-pulse.com/login.",
      "Built responsive dashboard and workspace UI components for reliable cross-device usage.",
      "Integrated structured REST API communication with secure session handling.",
    ],
    metrics: [
      { label: "Status", value: "Live Portal" },
      { label: "Platform", value: "Web SaaS" },
    ],
    links: [
      {
        label: "Open Portal",
        url: "https://success-pulse.com/login",
        type: "live",
      },
    ],
    deployment: "Production Web Portal",
  },
  {
    slug: "muslim-spouse",
    title: "Muslim Spouse",
    subtitle: "Pakistan Matrimonial & Matchmaking Web Platform",
    category: "Full-Stack",
    tags: ["Full-Stack", "Web / Platform", "SaaS / CRM"],
    summary:
      "Dedicated matrimonial and spouse-matching web application tailored for users in Pakistan, built with privacy-first profiles, smart preference filters, and guided match discovery.",
    description:
      "Muslim Spouse is a matrimonial web application tailored for individuals and families in Pakistan seeking serious, respectful marriage connections. Architected around verified profile onboarding, culturally aware preference filters (city, education, profession, family values), privacy controls, and modern match-discovery workflows.",
    role: "Full-Stack Developer",
    timeline: "Web Application",
    featured: false,
    previewVariant: "muslimspouse",
    accentColor: "#047857",
    stack: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL", "JWT Auth"],
    highlights: [
      "Designed culturally respectful matrimonial onboarding and profile discovery flows for Pakistan.",
      "Built preference-based filtering across location, education, career, and personal values.",
      "Implemented privacy-first account controls, authentication, and responsive mobile-friendly web UI.",
    ],
    metrics: [
      { label: "Region", value: "Pakistan" },
      { label: "Focus", value: "Matrimonial Web" },
    ],
    links: [],
  },
  {
    slug: "glohub",
    title: "GloHub",
    subtitle: "Medical Tourism Platform, CRM & Mobile Onboarding",
    category: "Healthcare",
    tags: ["Healthcare", "Mobile", "Full-Stack", "SaaS / CRM"],
    summary:
      "Microservices-backed medical tourism platform featuring a Next.js patient portal, 4-role CRM, real-time doctor-patient chat/video, and React Native barcode onboarding app.",
    description:
      "GloHub is a medical tourism platform built inside a pnpm monorepo with a microservices backend architecture. I built the patient-facing Next.js web frontend, a React Native onboarding mobile demo scanning web barcodes, a 4-role CRM (Admin, Clinics, Barbers, Patients), clinic discovery, appointment booking, barber referral tracking, real-time doctor-patient chat and video calls post-booking, and travel workflow foundations.",
    role: "Full-Stack & React Native Developer",
    timeline: "Multi-Platform Build",
    featured: false,
    previewVariant: "glohub",
    accentColor: "#0E7490",
    stack: ["Next.js", "React.js", "React Native", "Tailwind CSS", "Node.js", "PostgreSQL", "pnpm Workspaces", "Microservices"],
    highlights: [
      "Built patient-facing Next.js frontend inside a pnpm monorepo connected to a microservices backend.",
      "Created a React Native mobile onboarding app allowing patients to scan a web barcode to complete registration.",
      "Developed a multi-role CRM supporting Admin, Clinics, Barbers, and Patients with permission-based dashboards.",
      "Integrated real-time doctor-patient chat, live messaging, and post-booking video consultation workflows.",
    ],
    metrics: [
      { label: "CRM Roles", value: "4 Portals" },
      { label: "Architecture", value: "Microservices" },
      { label: "Mobile", value: "QR Onboarding" },
    ],
    links: [],
  },
  {
    slug: "finchoice",
    title: "FinChoice",
    subtitle: "Insurance Comparison & Quote Wizard",
    category: "SaaS / CRM",
    tags: ["SaaS / CRM", "Web / Platform"],
    summary:
      "Production-grade insurance comparison frontend in a monorepo featuring a persistent multi-step quote wizard, real-time filtering, and multilingual support.",
    description:
      "FinChoice is an insurance comparison platform engineered inside a monorepo architecture. I developed and maintained the multi-step quote wizard with persistent client-side state, integrated REST APIs for real-time quote generation, filtering, and side-by-side provider comparisons, and delivered responsive i18n experiences across desktop and mobile.",
    role: "Frontend / Full-Stack Engineer",
    timeline: "Production Monorepo",
    featured: false,
    previewVariant: "finchoice",
    accentColor: "#1E3A5F",
    stack: ["Next.js", "React.js", "TypeScript", "Redux Toolkit", "REST API", "i18n"],
    highlights: [
      "Built the multi-step insurance quote wizard with persistent client-side state.",
      "Integrated real-time quote generation, filtering, and provider comparison APIs.",
      "Maintained responsive desktop and mobile UX across a shared monorepo.",
    ],
    metrics: [
      { label: "UX Flow", value: "Multi-Step Wizard" },
      { label: "Architecture", value: "Monorepo" },
    ],
    links: [],
  },
  {
    slug: "propermit",
    title: "ProPermit",
    subtitle: "Permit Application & Approval Workflow",
    category: "SaaS / CRM",
    tags: ["SaaS / CRM", "Full-Stack"],
    summary:
      "Multi-stage permit review and approval platform featuring document uploads, status tracking, Prisma ORM, and Jest unit testing.",
    description:
      "ProPermit streamlines permit applications through multi-stage review queues, transparent status tracking, and structured document uploads. I worked full-stack across Next.js, NestJS, Prisma ORM, and PostgreSQL, backed by automated Jest unit tests for core workflow reliability.",
    role: "Full-Stack Developer",
    timeline: "Workflow Platform",
    featured: false,
    previewVariant: "propermit",
    accentColor: "#475569",
    stack: ["Next.js", "Node.js", "NestJS", "PostgreSQL", "Prisma ORM", "Jest"],
    highlights: [
      "Implemented multi-stage review workflow with granular approval status tracking.",
      "Built document upload handling and wrote automated Jest unit tests.",
    ],
    metrics: [{ label: "Testing", value: "Jest Suite" }],
    links: [],
  },
  {
    slug: "ahm-fragrances",
    title: "AHM Fragrances",
    subtitle: "E-Commerce Fragrance Storefront",
    category: "E-Commerce",
    tags: ["E-Commerce", "Full-Stack"],
    summary:
      "Full-stack fragrance e-commerce platform with product catalog, cart management, order status tracking, and JWT authentication.",
    description:
      "AHM Fragrances is a custom e-commerce platform built for a fragrance brand. I delivered the complete MERN/Next.js stack covering product catalog browsing, shopping cart management, order status tracking, and JWT-protected authentication and authorization APIs.",
    role: "Full-Stack Developer",
    timeline: "E-Commerce Store",
    featured: false,
    previewVariant: "ahm",
    accentColor: "#78350F",
    stack: ["Next.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "JWT"],
    highlights: [
      "Built catalog browsing, shopping cart management, and order status workflows.",
      "Implemented secure JWT authentication and role-aware authorization on Express APIs.",
    ],
    metrics: [{ label: "Database", value: "MongoDB" }],
    links: [],
  },
  {
    slug: "lotus-pro",
    title: "Lotus Pro",
    subtitle: "Professional Services Booking Platform",
    category: "SaaS / CRM",
    tags: ["SaaS / CRM", "Full-Stack"],
    summary:
      "Service booking platform offering appointment scheduling, provider profiles, and automated notification flows.",
    description:
      "Lotus Pro connects clients with service providers through structured profiles, appointment scheduling calendars, and automated notifications. I contributed full-stack development using React.js, Ant Design, styled-components, Node.js, NestJS, and PostgreSQL.",
    role: "Full-Stack Developer",
    timeline: "Booking Platform",
    featured: false,
    previewVariant: "lotuspro",
    accentColor: "#047857",
    stack: ["React.js", "Ant Design", "styled-components", "Node.js", "NestJS", "PostgreSQL"],
    highlights: [
      "Built provider profile management and appointment scheduling calendar flows.",
      "Delivered automated notifications backed by a NestJS and PostgreSQL API.",
    ],
    metrics: [{ label: "UI System", value: "Ant Design" }],
    links: [],
  },
];

export const totalProjectsClaim = "25+";
export const pendingProjectsNote =
  "Browse all active live-domain platforms and additional full-stack & mobile projects in one place. More builds are being added to reach 25+.";

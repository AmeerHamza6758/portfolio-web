import type { ResumeData } from "@/types/portfolio";

export const resume: ResumeData = {
  title: "Software Engineer",
  summary:
    "Software Engineer with 3+ years of experience building, shipping, and maintaining production web and mobile applications. Works across the full stack with TypeScript, React.js, Next.js, React Native, Angular, Node.js, NestJS, PostgreSQL, and MongoDB. Contributed to 7 live platforms in healthcare, skilled services, events, inventory, construction, and corporate web. Experienced in REST API design, real-time WebSockets, AI integration, JWT and RBAC security, Stripe payments, and deployment on AWS EC2 and Linux servers with NGINX and CI/CD.",
  skills: [
    { label: "Languages", items: "TypeScript, JavaScript (ES6+), SQL, HTML5, CSS3" },
    {
      label: "Frontend",
      items:
        "React.js, Next.js, Angular, Redux Toolkit, Zustand, TanStack Query (React Query), Tailwind CSS, Material-UI, Ant Design, Bootstrap, Responsive Design, SEO, Internationalization (i18n)",
    },
    { label: "Mobile", items: "React Native, Firebase Cloud Messaging (FCM), Push Notifications" },
    {
      label: "Backend",
      items:
        "Node.js, NestJS, Express.js, RESTful APIs, WebSockets (Socket.IO), Microservices, MVC, JWT Authentication, Role-Based Access Control (RBAC), Joi Validation",
    },
    {
      label: "Databases",
      items:
        "PostgreSQL, MongoDB, MySQL, Redis, Prisma ORM, TypeORM, Sequelize, Mongoose, Database Design, Query Optimization, Indexing",
    },
    {
      label: "Cloud and DevOps",
      items:
        "AWS EC2, Hostinger VPS, Hetzner, NGINX, SSL/TLS, Ubuntu Linux, CI/CD Pipelines, GitLab CI/CD",
    },
    {
      label: "AI and Integrations",
      items:
        "Deepgram Nova-3 Speech-to-Text, AI Superbill Generation, MCP Server, Prompt Engineering, Stripe Payments, Google Calendar API",
    },
    {
      label: "Tools and Practices",
      items:
        "Git, GitHub, GitLab, Jest Unit Testing, Postman, Jira, Agile/Scrum, SDLC, Code Review, Debugging",
    },
  ],
  experience: [
    {
      role: "Senior Software Engineer",
      company: "XYTECH",
      location: "Lahore, Pakistan",
      period: "Jul 2026 - Present",
      bullets: [
        "Lead mobile development of the LegendEHR Provider app, built from scratch in React Native and TypeScript for dermatology practices.",
        "Designed the app's data layer with TanStack Query caching, Joi schema validation, REST APIs, and real-time WebSocket updates.",
        "Deliver full-stack features for the LegendEHR web platform and manage production deployments on cloud VPS servers.",
      ],
    },
    {
      role: "Full Stack Developer",
      company: "BuiltinSoft",
      location: "Rahimyar Khan, Pakistan",
      period: "May 2024 - Jul 2026",
      bullets: [
        "Shipped 5+ production web applications for marketplace, insurance, healthcare, and event management clients using React.js, Next.js, Node.js, and NestJS.",
        "Designed secure RESTful APIs with JWT authentication and role-based access control (RBAC) for multi-tenant platforms.",
        "Improved average API response time by about 35% by optimizing MongoDB aggregation pipelines, PostgreSQL queries, and indexes.",
        "Built live notifications, messaging, and status updates with Socket.IO at sub-100ms response times.",
        "Integrated Stripe one-time payments, subscription billing, and webhook handling across production platforms.",
        "Deployed applications on AWS EC2 with NGINX, SSL/TLS, and custom domains, and automated releases with GitLab CI/CD.",
        "Cut UI scaffolding time by about 30% by automating Figma-to-code workflows with MCP Server.",
      ],
    },
    {
      role: "Associate Software Engineer",
      company: "DanZee Tech",
      location: "Rahimyar Khan, Pakistan",
      period: "Jan 2024 - May 2024",
      bullets: [
        "Delivered 3 responsive React.js and Tailwind CSS interfaces that scored 90+ on Google Lighthouse.",
        "Reduced unnecessary React re-renders by about 40% using React Query, Axios, and improved state management.",
        "Built a reusable React Hooks component library that cut feature development time by about 25%.",
      ],
    },
    {
      role: "MERN Stack Intern",
      company: "SCUBE",
      location: "Pakistan",
      period: "Oct 2023 - Dec 2023",
      bullets: [
        "Built CRUD REST APIs, responsive React.js components, and MongoDB integrations in a team using Git.",
      ],
    },
  ],
  projects: [
    {
      name: "LegendEHR",
      description: "Dermatology EHR Platform and Provider Mobile App",
      url: "https://legendehr.com",
      stack: "React Native, TypeScript, Next.js, PostgreSQL, TanStack Query, WebSockets, Firebase, Deepgram Nova-3",
      bullets: [
        "Integrated Deepgram Nova-3 speech-to-text with an AI model that identifies diagnoses and procedures and generates clinical superbills.",
        "Added real-time WebSocket updates and Firebase push notifications for clinical workflows.",
        "Built web platform features for scheduling, clinical templates, and patient portals.",
      ],
    },
    {
      name: "Global Institute for Sustainable Leadership (GISL)",
      description: "Forum Website and Admin Portal",
      url: "https://globalinstituteforsustainableleadership.org",
      stack: "Next.js, React.js, NestJS, PostgreSQL, Tailwind CSS, NGINX, Hostinger VPS",
      bullets: [
        "Delivered the full project from UI design to production: public website, admin portal, and backend API.",
        "Built a role-protected admin dashboard for managing applications, events, and website content.",
        "Deployed the complete stack on a Linux VPS with NGINX reverse proxy, custom domains, and SSL/TLS.",
      ],
    },
    {
      name: "myUSta",
      description: "Skilled Services Marketplace",
      url: "https://app.myusta.al",
      stack: "Next.js, TypeScript, Redux Toolkit, Tailwind CSS, WebSockets, i18n",
      bullets: [
        "Built job posting, contract, provider matching, messaging, and proof-of-work flows for customers and trade professionals.",
        "Improved provider-customer matching accuracy by about 30% with AI-assisted job posts.",
        "Implemented a bilingual interface in Albanian and English with SEO-structured pages.",
      ],
    },
    {
      name: "Learn Local",
      description: "Event Management Platform",
      url: "https://learnlocal.app",
      stack: "Next.js, NestJS, PostgreSQL, TypeORM, Redux Toolkit, Google Calendar API",
      bullets: [
        "Built separate dashboards and permissions for Hosts, Attendees, and Ambassadors.",
        "Developed the event subscription engine, in-app and email notifications, and Google Calendar integration.",
        "Optimized NestJS APIs and PostgreSQL queries to support 100+ concurrent users.",
      ],
    },
    {
      name: "InventoryHQ",
      description: "Contractor Inventory and Equipment SaaS",
      url: "https://inventory-hq.com",
      stack: "Angular, NestJS, Node.js, PostgreSQL, TypeORM",
      bullets: [
        "Developed real-time tracking for equipment, truck stock, tool custody, and job materials.",
        "Built automated low-stock alerts and operational reporting dashboards.",
      ],
    },
    {
      name: "GharPlans",
      description: "House Design and Construction Platform",
      url: "https://gharplans.pk",
      stack: "Next.js, TypeScript, NestJS, PostgreSQL, Tailwind CSS",
      bullets: [
        "Built floor plan discovery with multi-criteria search and filtering, plus construction service and building material flows.",
      ],
    },
    {
      name: "horizoNXT",
      description: "Corporate Technology Website",
      url: "https://horizonxt.tech",
      stack: "Next.js, TypeScript, Zustand, Tailwind CSS, i18n",
      bullets: ["Developed a responsive, multilingual, SEO-structured company website."],
    },
  ],
  otherProjects: [
    {
      name: "GloHub",
      text: "Medical tourism portal, 4-role CRM, and React Native demo app. Next.js, Node.js, PostgreSQL, Microservices.",
    },
    {
      name: "FinChoice",
      text: "Insurance comparison frontend with a multi-step quote wizard. Next.js, TypeScript, Redux Toolkit.",
    },
    {
      name: "SuccessPulse",
      text: "SaaS portal with secure login and responsive dashboards. React.js, Next.js, TypeScript, JWT.",
    },
    {
      name: "ProPermit",
      text: "Permit approval workflow with Jest unit tests. Next.js, NestJS, Prisma, PostgreSQL.",
    },
    {
      name: "Muslim Spouse",
      text: "Matchmaking platform with preference filters. Next.js, TypeScript, Node.js, PostgreSQL.",
    },
    {
      name: "AHM Fragrances",
      text: "E-commerce store with catalog, cart, and order tracking. Next.js, Express.js, MongoDB, JWT.",
    },
    {
      name: "Lotus Pro",
      text: "Service booking platform with scheduling and notifications. React.js, NestJS, PostgreSQL.",
    },
  ],
};

// Single source of truth for the site's content. Update this file, not the components.

/** Start of the current ServiceNow role; experience text is derived from it at build time. */
export const SERVICENOW_START = "2022-10-01";

/** Whole years elapsed since `isoDate` (e.g. 4 for Oct 2022 → Nov 2026). */
export function yearsSince(isoDate, now = new Date()) {
  const start = new Date(isoDate);
  let years = now.getFullYear() - start.getFullYear();
  const beforeAnniversary =
    now.getMonth() < start.getMonth() ||
    (now.getMonth() === start.getMonth() && now.getDate() < start.getDate());
  if (beforeAnniversary) years -= 1;
  return Math.max(years, 0);
}

export const snYears = `${yearsSince(SERVICENOW_START)}+`;

export const site = {
  url: "https://jovanportfolio.netlify.app",
  title: "Jovan Raosavljevic | Senior ServiceNow Developer & Integrations",
  description: `Senior ServiceNow Portal Developer with ${snYears} years of experience building enterprise customer portals, backend applications, REST API integrations and automation across CSM, ITSM and SPM. Based in Novi Sad, Serbia.`,
  image: "/assets/portrait.jpg",
};

export const profile = {
  name: "Jovan Raosavljevic",
  firstName: "Jovan",
  role: "Senior ServiceNow Portal Developer",
  location: "Novi Sad, Serbia",
  email: "raosavljevicjovan.jr@gmail.com",
  cv: "/assets/jovan-cv.pdf",
  links: {
    linkedin: "https://www.linkedin.com/in/jovan-raosavljevic/",
    github: "https://github.com/JoBaHP",
  },
  employer: "POPX UK",
  certification: {
    name: "ServiceNow Certified System Administrator (CSA)",
    issuer: "ServiceNow",
    year: 2024,
  },
  languages: [
    { name: "Serbian", level: "Native" },
    { name: "English", level: "Professional working" },
    { name: "Spanish", level: "Intermediate" },
  ],
};

export const experience = [
  {
    period: "Oct 2022 – Present",
    company: "POPX UK",
    role: "Senior ServiceNow Portal Developer",
    summary:
      "Building B2B customer-service portals on ServiceNow (CSM, ITSM & SPM) for managed IT, telecoms and cloud providers.",
    highlights: [
      {
        label: "Service Portal",
        text: "Develop and maintain B2B customer portals and contribute to the shared component library behind 10+ portals: custom widgets and reusable AngularJS directives for validated forms, tabs, filters, pagination and attachments.",
      },
      {
        label: "CSM",
        cvText:
          "Case and major issue management, accounts and contacts, entitlements and SLAs, outage notifications, knowledge and community, omnichannel with AWA and playbooks; decision trees (Diagram Builder) and CSAT/NPS surveys.",
        text: "Case and major issue management, accounts, contacts and account teams, install base, entitlements, contracts and SLAs, outage notifications, knowledge and community, appointments, omnichannel with AWA, playbooks and the CSM Workspace; decision trees (Diagram Builder) and CSAT/NPS surveys.",
      },
      {
        label: "ITSM",
        cvText:
          "Incident, problem and change management (CAB, standard change proposals), request management and the Service Catalog (record producers, order guides), SLAs, CMDB, Virtual Agent and Performance Analytics.",
        text: "Incident, problem and change management (CAB, change calendar, standard change proposals), request management and the Service Catalog (record producers, order guides, variable sets), SLAs, CMDB, assets, knowledge, on-call scheduling, Virtual Agent and Performance Analytics.",
      },
      {
        label: "SPM",
        text: "Demand management, project portfolio management and time card management, including a custom Service Portal timesheet calendar with a week view, copy-week and an AngularJS service layer.",
      },
      {
        label: "Scripting & security",
        text: "Script Includes, Business Rules, Client Scripts, UI Policies and GlideRecord/GlideAggregate queries; ACLs, company masquerading, encoded-query row-level security and GlideRecordSecure for multi-tenant data.",
      },
      {
        label: "Integrations",
        text: "Build and maintain REST integrations with external CRM, billing, payment, messaging and monitoring platforms, including Salesforce, Stripe, Twilio and Slack; surface invoice and service-health data through Highcharts dashboards. Hands-on work also includes API-key authenticated invoice retrieval, paginated API consumption, JSON response handling, and reconciling external service/account data against ServiceNow records.",
      },
      {
        label: "UI & accessibility",
        text: "ARIA roles and labels, keyboard support, per-client SCSS theming, translations with getMessage, and email notifications.",
      },
    ],
  },
  {
    period: "2020 – 2022",
    company: "Freelance",
    location: "Novi Sad, Serbia",
    role: "Web Developer",
    summary: "Websites and web apps for small businesses, on demand.",
    cvHighlights: [
      "Designed and built responsive websites and web apps with React, Next.js and Node.js, including REST endpoints and user authentication.",
      "Maintained and fixed existing client sites, including platform migrations with DNS and MX record changes.",
    ],
    highlights: [
      "Designed and built responsive websites and web apps with React, Next.js and Node.js, including REST endpoints and user authentication.",
      "Maintained and fixed existing client sites, including platform migrations with DNS and MX record changes.",
      "Worked directly with clients from different industries to turn requirements into working products.",
    ],
  },
  {
    period: "2015 – 2019",
    company: "Royal Caribbean International",
    location: "USA",
    role: "Executive, Sports Team",
    summary: "Guest activities on board, as a member of the sports team.",
    cvHighlights: [
      "Organised leisure and sports activities for onboard guests, and handled high-pressure situations such as medical emergencies.",
      "Awarded “Employee of the Month” for consistently going above and beyond for guests.",
    ],
    highlights: [
      "Organised leisure and sports activities for onboard guests.",
      "Handled high-pressure situations, including medical emergencies and water incidents, together with other departments.",
      "Awarded “Employee of the Month” for consistently going above and beyond for guests.",
    ],
  },
];

export const education = [
  {
    year: 2020,
    title: "Java Web Development",
    school: "FTN Informatika, Novi Sad",
  },
  {
    year: 2019,
    title: "Basics of Java Programming",
    school: "FTN Informatika, Novi Sad",
  },
];

/**
 * ServiceNow skills grouped by module. `short` and `cvItems` are the condensed heading and list used on the
 * one-page CV; the site shows `title` and `items`.
 */
export const servicenowSkillGroups = [
  {
    title: "Customer Service Management (CSM)",
    short: "CSM",
    items: [
      "Case management",
      "Major issue management",
      "Accounts, contacts & account teams",
      "Install base, entitlements & contracts",
      "Customer SLAs",
      "Outage notifications & service status",
      "Customer Service Portal",
      "Knowledge base & community",
      "Appointment booking",
      "Omnichannel & AWA",
      "Playbooks",
      "CSM Configurable Workspace",
      "Proactive Customer Service Operations",
      "Decision trees (Diagram Builder)",
      "CSAT / NPS surveys",
    ],
    cvItems: [
      "Cases & major issues",
      "Accounts",
      "Entitlements & SLAs",
      "Outages",
      "Knowledge",
      "Omnichannel & AWA",
      "Playbooks",
      "Decision trees",
      "CSAT / NPS",
    ],
  },
  {
    title: "IT Service Management (ITSM)",
    short: "ITSM",
    items: [
      "Incident & major incident management",
      "Problem management",
      "Change management (CAB, change calendar)",
      "Standard changes & proposals",
      "Request management & Service Catalog",
      "Record producers",
      "Order guides & variable sets",
      "Service Level Management",
      "CMDB",
      "Asset management",
      "Knowledge management",
      "On-call scheduling",
      "Virtual Agent",
      "Performance Analytics",
      "Service Operations Workspace",
      "Employee Center",
    ],
    cvItems: [
      "Incident",
      "Problem",
      "Change & CAB",
      "Request & Service Catalog",
      "Record producers",
      "SLAs",
      "CMDB & assets",
      "Knowledge",
      "On-call",
      "Virtual Agent",
      "Performance Analytics",
      "Employee Center",
    ],
  },
  {
    title: "Strategic Portfolio Management (SPM)",
    short: "SPM",
    items: [
      "Demand management",
      "Project portfolio management",
      "Time card management",
    ],
    cvItems: ["Demand", "Project portfolio (PPM)", "Time cards"],
  },
  {
    title: "Platform & scripting",
    short: "Platform & scripting",
    items: [
      "Script Includes",
      "Business Rules",
      "Client Scripts",
      "UI Policies & UI Actions",
      "ACLs",
      "GlideRecord / GlideAggregate",
      "Company masquerading",
      "Notifications & email scripts",
      "REST integrations",
      "API authentication, query parameters and pagination",
      "JSON data mapping and reconciliation",
      "Integration troubleshooting and response handling",
    ],
    cvItems: [
      "Script Includes",
      "Business Rules",
      "Client Scripts",
      "UI Policies",
      "ACLs",
      "Glide API",
      "REST",
    ],
  },
  {
    title: "Service Portal & UI",
    short: "Service Portal & UI",
    items: [
      "Service Portal",
      "AngularJS widgets & directives",
      "SCSS theming",
      "Accessibility (ARIA)",
      "Highcharts dashboards",
    ],
    cvItems: [
      "Widgets",
      "AngularJS directives",
      "SCSS theming",
      "Accessibility",
      "Highcharts",
    ],
  },
];

export const servicenowSkills = servicenowSkillGroups.flatMap(
  (group) => group.items,
);

/** Icon tiles in the Skills section. `icon` is a file in /public/assets/skills. */
export const techSkills = [
  { name: "ServiceNow", icon: "servicenow.svg" },
  { name: "AngularJS", icon: "angularjs.svg" },
  { name: "JavaScript", icon: "javascript.webp" },
  { name: "TypeScript", icon: "typescript.svg" },
  { name: "React", icon: "react.webp" },
  { name: "Next.js", icon: "nextjs.webp" },
  { name: "Node.js", icon: "node.webp" },
  { name: "HTML & CSS", icon: "html.webp" },
  { name: "Tailwind CSS", icon: "tailwind.webp" },
  { name: "PostgreSQL", icon: "postgresql.svg" },
  { name: "MongoDB", icon: "mongo.webp" },
  { name: "Git & GitHub", icon: "github1.webp" },
];

export const projectCategories = ["All", "ServiceNow", "Web"];

/**
 * Projects. `slug` doubles as the URL (e.g. /servicenow-portal), so keep existing slugs stable.
 * `illustrative: true` marks mock-up images for client work that can't be shown.
 * `image` is the WebP shown on the site; `ogImage` is a JPG for link previews (not every crawler reads WebP).
 */
export const projects = [
  {
    slug: "servicenow-portal",
    category: "ServiceNow",
    title: "Multi-tenant Customer Portals",
    subtitle: "ServiceNow Service Portal · CSM, ITSM & SPM",
    image: "/assets/projects/sn-portal.svg",
    illustrative: true,
    summary:
      "Self-service portals for the B2B customers of managed IT, telecoms and cloud providers, built on a shared component library behind 10+ portals.",
    overview:
      "Each client gets its own branded portal, but all of them are built from one shared library of widgets, directives and server-side utilities, so a fix or feature built once reaches every portal. Customers use the portals to raise and track cases, incidents and demands, order services, follow changes and orders, and find answers in the knowledge base.",
    highlights: [
      "Custom Service Portal widgets and reusable AngularJS directives (form controls with ngModel validation, tabs, filters, pagination, attachment manager) shared across portals.",
      "CSM: case and major issue management for B2B customers, accounts and contacts, entitlements and SLAs, outage notifications and service status, knowledge and community, appointments, guided-triage decision trees built with Diagram Builder, and CSAT and NPS surveys.",
      "ITSM: incident, problem and change management (CAB, change calendar, standard change proposals), request management, CMDB and asset views.",
      "SPM: demand management, project portfolio views and time cards.",
      "Server- and client-side scripting: Script Includes, Business Rules, Client Scripts and UI Policies.",
      "Service Catalog: record producers, multi-step catalog items and order guides, variables, catalog UI policies and client scripts.",
      "Multi-tenant data separation: ACLs, company masquerading for account admins, encoded-query row-level security and GlideRecordSecure.",
      "Per-client SCSS theming, accessible markup (ARIA roles and labels, keyboard support, screen-reader text) and translations with getMessage.",
      "Email notifications and email scripts for registration, reminders and ticket updates.",
    ],
    tech: [
      "ServiceNow",
      "Service Portal",
      "AngularJS",
      "Glide API",
      "Service Catalog",
      "Diagram Builder",
      "Assessments",
      "SCSS",
    ],
  },
  {
    slug: "servicenow-integration",
    category: "ServiceNow",
    title: "Integrations & Live Dashboards",
    subtitle: "ServiceNow · REST · Highcharts",
    image: "/assets/projects/sn-integrations.svg",
    illustrative: true,
    summary:
      "REST API integrations that bring billing, CRM and operational data into ServiceNow, plus reconciliation processes that identify differences between external platforms and ServiceNow records.",
    overview:
      "Customers of managed service providers often need information spread across billing, CRM and monitoring platforms. ServiceNow integrations bring relevant data into the customer portal, while backend reconciliation compares records across systems to identify account or service mismatches. The work combines API communication, data mapping, pagination, response handling and clear reporting of discrepancies.",
    highlights: [
      "Configurable connector classes (Script Includes) that allow integrations to be enabled or disabled per client without changing shared portal code.",
      "Billing REST API operations to retrieve invoice lists and invoice details, using API-key authentication, configurable filters, sorting, offset/limit parameters and JSON response metadata.",
      "Paginated retrieval of external service records, mapping external account identifiers to ServiceNow accounts, and comparing them with active CMDB configuration items.",
      "Consolidated mismatch reporting; a separate ServiceNow incident-creation method can be invoked by the calling process when appropriate.",
      "Invoice, credit-note and order views from CRM and finance platforms such as Salesforce.",
      "Stripe checkout for payments made from the portal.",
      "Integration response handling and exception logging; retry policies and automated alerting are not claimed as part of these examples.",
      "Live Highcharts dashboards for network, SD-WAN, firewall, backup and disaster-recovery monitoring.",
      "Messaging integrations with Twilio and Slack.",
    ],
    tech: [
      "ServiceNow",
      "REST APIs",
      "Script Includes",
      "AngularJS",
      "Highcharts",
      "Salesforce",
      "Stripe",
      "Twilio",
    ],
  },
  {
    slug: "servicenow-timesheet",
    category: "ServiceNow",
    title: "Timesheet Calendar App",
    subtitle: "ServiceNow SPM · Time Card Management · AngularJS",
    image: "/assets/projects/sn-timesheet.svg",
    illustrative: true,
    summary:
      "A week-view time-tracking app on Service Portal that replaces the classic time card form.",
    overview:
      "Logging time in the standard Time Card Management (SPM) form means one record per task per week and a lot of clicking. This Service Portal app shows the whole week as a calendar grid, so people can enter hours inline, copy last week's tasks and submit in a few clicks.",
    highlights: [
      "Week-view calendar widget with inline hour entry per task and day, plus daily and weekly totals.",
      "Copy-week modal that reuses the previous week's tasks in one step.",
      "AngularJS service layer for client-side state, with server-side Script Include utilities that load and save time cards.",
      "Responsive SCSS layout with keyboard-friendly controls.",
    ],
    tech: [
      "ServiceNow",
      "Service Portal",
      "AngularJS",
      "Script Includes",
      "SCSS",
    ],
  },
  {
    slug: "community-portal",
    category: "Web",
    title: "Residential Community Portal",
    subtitle: "Next.js 16 · TypeScript · PostgreSQL",
    image: "/assets/projects/community.svg",
    illustrative: true,
    summary:
      "A private management app for a residential building: announcements, finances, voting, tenders, maintenance requests and a document archive.",
    overview:
      "A full-stack web app that a building's residents and manager use day to day. Residents request access and sign in with email or Google, then follow announcements and the building calendar, vote on decisions, report maintenance issues and read documents. The manager tracks the building fund, investments, fire-safety inspections and contractor tenders with offers and votes.",
    highlights: [
      "Next.js App Router with server components and route handlers, written in TypeScript.",
      "PostgreSQL with Prisma ORM across 20+ data models (residents, transactions, polls, tenders, inspections, documents).",
      "Auth.js (NextAuth) sign-in with credentials and Google, access requests and role-based permissions.",
      "Document archive mirrored to Google Drive, with uploads of PDF, Word and Excel files.",
      "AI-assisted document processing with the Groq API, and email notifications with Nodemailer.",
      "shadcn/ui and Tailwind CSS interface with light and dark themes.",
    ],
    tech: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Auth.js",
      "Tailwind CSS",
      "shadcn/ui",
      "Groq API",
    ],
    code: "https://github.com/JoBaHP/stambena-zajednica",
  },
  {
    slug: "ecommerce",
    category: "Web",
    title: "Next.js E-commerce Store",
    subtitle: "Next.js · TypeScript · Prisma · Stripe",
    image: "/assets/projects/ecommerce.webp",
    ogImage: "/assets/projects/ecommerce.jpg",
    summary:
      "An online store with product catalogue, cart, checkout with Stripe and PayPal, and an admin dashboard.",
    overview:
      "A full-stack e-commerce app built to practise a modern production stack end to end. Shoppers browse and search products by category, add them to the cart and pay with Stripe or PayPal. Admins manage products, orders and users from a protected dashboard.",
    highlights: [
      "Next.js with TypeScript, deployed on Vercel.",
      "Serverless PostgreSQL (Neon) with Prisma ORM and schema migrations.",
      "NextAuth sign-in with role-based admin access.",
      "Stripe and PayPal payments, with Zod validation on every form.",
    ],
    tech: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "NextAuth",
      "Stripe",
      "PayPal",
      "Zod",
    ],
    demo: "https://ecommerce-orcin-zeta-73.vercel.app",
    code: "https://github.com/JoBaHP/nextjs-ecommerce",
  },
  {
    slug: "restaurant",
    category: "Web",
    title: "Livorno Restaurant",
    subtitle: "React · Firebase · Google Maps",
    image: "/assets/projects/livorno-restaurant.webp",
    ogImage: "/assets/projects/livorno-restaurant.jpg",
    summary:
      "Website for a pizzeria in Novi Sad with online ordering and payments.",
    overview:
      "A React website for a real restaurant. Guests can browse the menu, order food online and pay, see opening hours and find the restaurant on an embedded Google Map. Ordering runs on the GloriaFood API.",
    highlights: [
      "React single-page app, hosted statically.",
      "Online ordering and payments through the GloriaFood API.",
      "Google Maps API integration for the location.",
      "Firebase used during development.",
    ],
    tech: [
      "React",
      "JavaScript",
      "CSS",
      "Firebase",
      "Google Maps API",
      "GloriaFood API",
    ],
    demo: "https://pizzerialivorno.rs",
    code: "https://github.com/JoBaHP/react-livorno",
  },
  {
    slug: "crypto",
    category: "Web",
    title: "Crypto App",
    subtitle: "React · Redux Toolkit · Firebase",
    image: "/assets/projects/crypto.webp",
    ogImage: "/assets/projects/crypto.jpg",
    summary:
      "Cryptocurrency prices and news, with accounts and personal watch lists.",
    overview:
      "A React app that shows live cryptocurrency prices, charts and news from RapidAPI. Users can create an account with their email and save coins to a personal watch list stored in Cloud Firestore.",
    highlights: [
      "Redux Toolkit and RTK Query for API data.",
      "Firebase Authentication and Cloud Firestore for per-user watch lists.",
      "Client-side routing with React Router and an Ant Design UI.",
    ],
    tech: [
      "React",
      "Redux Toolkit",
      "Firebase",
      "React Router",
      "Ant Design",
      "RapidAPI",
    ],
    demo: "https://cryptons-app.netlify.app/",
    code: "https://github.com/JoBaHP/crypto-app",
  },
  {
    slug: "agency",
    category: "Web",
    title: "Agency Website",
    subtitle: "React · SASS",
    image: "/assets/projects/agency.webp",
    ogImage: "/assets/projects/agency.jpg",
    summary:
      "Marketing website for a digital agency, with a theme switcher and contact form.",
    overview:
      "A React website for a digital marketing agency. Content is loaded from a JSON file, the contact form is fully controlled, and theme state is shared through React Context and custom hooks.",
    highlights: [
      "React with custom hooks and the Context API for theme state.",
      "Content driven from JSON data.",
      "SASS styling with a light and dark theme.",
    ],
    tech: ["React", "JavaScript", "SASS"],
    demo: "https://buildup-agency.netlify.app/",
    code: "https://github.com/JoBaHP/BuildUp-agency",
  },
  {
    slug: "blog",
    category: "Web",
    title: "Personal Blog",
    subtitle: "Next.js · GraphQL CMS · Tailwind",
    image: "/assets/projects/blogmart.webp",
    ogImage: "/assets/projects/blogmart.jpg",
    summary: "A responsive blog powered by a headless GraphQL CMS.",
    overview:
      "A Next.js blog styled with Tailwind CSS that pulls posts from a headless GraphQL CMS (GraphCMS, now Hygraph). It includes categories, comments, a newsletter sign-up and lazy-loaded images.",
    highlights: [
      "Next.js static generation with dynamic routes for posts and categories.",
      "Content from a headless GraphQL CMS.",
      "Comment and subscription forms, lazy-loaded images.",
    ],
    tech: ["Next.js", "React", "GraphQL", "Tailwind CSS"],
    code: "https://github.com/JoBaHP/graphcms_blog",
  },
];

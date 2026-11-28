// Single source of truth for the site's content. Update this file, not the components.

/** Start of the current ServiceNow role; experience text is derived from it at build time. */
export const SERVICENOW_START = "2022-10-01";

/** Whole years elapsed since `isoDate` (e.g. 4 for Oct 2022 → Nov 2026). */
export function yearsSince(isoDate, now = new Date()) {
  const start = new Date(isoDate);
  let years = now.getFullYear() - start.getFullYear();
  const beforeAnniversary =
    now.getMonth() < start.getMonth() || (now.getMonth() === start.getMonth() && now.getDate() < start.getDate());
  if (beforeAnniversary) years -= 1;
  return Math.max(years, 0);
}

export const snYears = `${yearsSince(SERVICENOW_START)}+`;

export const site = {
  url: "https://jovanportfolio.netlify.app",
  title: "Jovan Raosavljevic | ServiceNow Developer",
  description: `ServiceNow developer with ${snYears} years building customer-service portals, Service Catalog experiences and integrations on the ServiceNow platform. Based in Novi Sad, Serbia.`,
  image: "/assets/personal.jpg",
};

export const profile = {
  name: "Jovan Raosavljevic",
  firstName: "Jovan",
  role: "ServiceNow Developer",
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
    { name: "Spanish" },
  ],
};

export const experience = [
  {
    period: "Oct 2022 – Present",
    company: "POPX UK",
    role: "ServiceNow Developer",
    summary:
      "Building B2B customer-service portals on ServiceNow (CSM & ITSM) for managed IT, telecoms and cloud providers.",
    highlights: [
      "Lead end-to-end development of client portals on Service Portal, contributing to the shared component library behind 10+ portals.",
      "Build custom widgets and reusable AngularJS directives (validated form controls, tabs, filters, pagination, attachments) backed by Script Includes and the Glide API.",
      "Deliver Service Catalog experiences: record producers, multi-step catalog items and order guides, variables, catalog UI policies and client scripts.",
      "Integrate portals with CRM, finance, payment, messaging and monitoring platforms (Salesforce, Stripe, Twilio, Slack), with live Highcharts dashboards for invoices, SD-WAN, firewall, backup and disaster recovery.",
      "Implement multi-tenant data separation for B2B accounts: company masquerading, encoded-query row-level security, GlideRecordSecure and ACLs.",
      "Build guided-triage decision trees with Diagram Builder, CSAT and NPS surveys with Assessments, and email notifications.",
      "Built a timesheet calendar app on Service Portal with a week view, copy-week and an AngularJS service layer.",
      "Own UI and accessibility: ARIA roles and labels, keyboard support, per-client SCSS theming and translations with getMessage.",
    ],
  },
  {
    period: "2020 – 2022",
    company: "Freelance",
    location: "Novi Sad, Serbia",
    role: "Web Developer",
    summary: "Websites and web apps for small businesses, on demand.",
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
    highlights: [
      "Organised leisure and sports activities for onboard guests.",
      "Handled high-pressure situations, including medical emergencies and water incidents, together with other departments.",
      "Awarded “Employee of the Month” for consistently going above and beyond for guests.",
    ],
  },
];

export const education = [
  { year: 2020, title: "Java Web Development", school: "FTN Informatika, Novi Sad" },
  { year: 2019, title: "Basics of Java Programming", school: "FTN Informatika, Novi Sad" },
];

export const servicenowSkills = [
  "Service Portal",
  "AngularJS widgets & directives",
  "Service Catalog",
  "CSM & ITSM",
  "Script Includes & Glide API",
  "Business Rules & Client Scripts",
  "UI Policies & UI Actions",
  "Notifications & email scripts",
  "ACLs & multi-tenant security",
  "Diagram Builder decision trees",
  "Assessments (CSAT / NPS)",
  "REST integrations",
  "SCSS theming",
  "Accessibility (ARIA)",
];

/** Icon tiles in the Skills section. `icon` is a file in /public/assets/skills. */
export const techSkills = [
  { name: "ServiceNow", icon: "servicenow.svg" },
  { name: "AngularJS", icon: "angularjs.svg" },
  { name: "JavaScript", icon: "javascript.png" },
  { name: "TypeScript", icon: "typescript.svg" },
  { name: "React", icon: "react.png" },
  { name: "Next.js", icon: "nextjs.png" },
  { name: "Node.js", icon: "node.png" },
  { name: "HTML & CSS", icon: "html.png" },
  { name: "Tailwind CSS", icon: "tailwind.png" },
  { name: "PostgreSQL", icon: "postgresql.svg" },
  { name: "MongoDB", icon: "mongo.png" },
  { name: "Git & GitHub", icon: "github1.png" },
];

export const projectCategories = ["All", "ServiceNow", "Web"];

/**
 * Projects. `slug` doubles as the URL (e.g. /servicenow-portal), so keep existing slugs stable.
 * `illustrative: true` marks mock-up images for client work that can't be shown.
 */
export const projects = [
  {
    slug: "servicenow-portal",
    category: "ServiceNow",
    title: "Multi-tenant Customer Portals",
    subtitle: "ServiceNow Service Portal · CSM & ITSM",
    image: "/assets/projects/sn-portal.svg",
    illustrative: true,
    summary:
      "Self-service portals for the B2B customers of managed IT, telecoms and cloud providers, built on a shared component library behind 10+ portals.",
    overview:
      "Each client gets its own branded portal, but all of them are built from one shared library of widgets, directives and server-side utilities, so a fix or feature built once reaches every portal. Customers use the portals to raise and track cases and incidents, order services, follow changes and orders, and find answers in the knowledge base.",
    highlights: [
      "Custom Service Portal widgets and reusable AngularJS directives (form controls with ngModel validation, tabs, filters, pagination, attachment manager) shared across portals.",
      "Case and ticket journeys for CSM and ITSM: raise, update, escalate and resolve, with order tracking and a change calendar.",
      "Service Catalog: record producers, multi-step catalog items and order guides, variables, catalog UI policies and client scripts.",
      "Multi-tenant data separation: company masquerading for account admins, encoded-query row-level security, GlideRecordSecure and ACLs.",
      "Guided-triage decision trees built with Diagram Builder, plus CSAT and NPS surveys and dashboards with Assessments.",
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
      "Bringing CRM, finance, payment and monitoring data into the customer portal, so customers see invoices, service health and backups in one place.",
    overview:
      "Customers of managed service providers usually log in to several tools to check invoices, network health or backups. These portal features pull that data into ServiceNow through configurable connectors and show it on live dashboards next to their cases and orders.",
    highlights: [
      "Configurable connector classes (Script Includes), so each client portal can switch integrations on or off without code changes.",
      "Invoice, credit-note and order views from CRM and finance platforms such as Salesforce.",
      "Stripe checkout for payments made from the portal.",
      "Live Highcharts dashboards for network, SD-WAN, firewall, backup and disaster-recovery monitoring.",
      "Messaging integrations with Twilio and Slack.",
    ],
    tech: ["ServiceNow", "REST APIs", "Script Includes", "AngularJS", "Highcharts", "Salesforce", "Stripe", "Twilio"],
  },
  {
    slug: "servicenow-timesheet",
    category: "ServiceNow",
    title: "Timesheet Calendar App",
    subtitle: "ServiceNow Service Portal · AngularJS",
    image: "/assets/projects/sn-timesheet.svg",
    illustrative: true,
    summary: "A week-view time-tracking app on Service Portal that replaces the classic time card form.",
    overview:
      "Logging time in the standard time card form means one record per task per week and a lot of clicking. This Service Portal app shows the whole week as a calendar grid, so people can enter hours inline, copy last week's tasks and submit in a few clicks.",
    highlights: [
      "Week-view calendar widget with inline hour entry per task and day, plus daily and weekly totals.",
      "Copy-week modal that reuses the previous week's tasks in one step.",
      "AngularJS service layer for client-side state, with server-side Script Include utilities that load and save time cards.",
      "Responsive SCSS layout with keyboard-friendly controls.",
    ],
    tech: ["ServiceNow", "Service Portal", "AngularJS", "Script Includes", "SCSS"],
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
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Auth.js", "Tailwind CSS", "shadcn/ui", "Groq API"],
    code: "https://github.com/JoBaHP/stambena-zajednica",
  },
  {
    slug: "ecommerce",
    category: "Web",
    title: "Next.js E-commerce Store",
    subtitle: "Next.js · TypeScript · Prisma · Stripe",
    image: "/assets/projects/ecommerce.jpg",
    summary: "An online store with product catalogue, cart, checkout with Stripe and PayPal, and an admin dashboard.",
    overview:
      "A full-stack e-commerce app built to practise a modern production stack end to end. Shoppers browse and search products by category, add them to the cart and pay with Stripe or PayPal. Admins manage products, orders and users from a protected dashboard.",
    highlights: [
      "Next.js with TypeScript, deployed on Vercel.",
      "Serverless PostgreSQL (Neon) with Prisma ORM and schema migrations.",
      "NextAuth sign-in with role-based admin access.",
      "Stripe and PayPal payments, with Zod validation on every form.",
    ],
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "NextAuth", "Stripe", "PayPal", "Zod"],
    demo: "https://ecommerce-orcin-zeta-73.vercel.app",
    code: "https://github.com/JoBaHP/nextjs-ecommerce",
  },
  {
    slug: "restaurant",
    category: "Web",
    title: "Livorno Restaurant",
    subtitle: "React · Firebase · Google Maps",
    image: "/assets/projects/livorno-restaurant.jpg",
    summary: "Website for a pizzeria in Novi Sad with online ordering and payments.",
    overview:
      "A React website for a real restaurant. Guests can browse the menu, order food online and pay, see opening hours and find the restaurant on an embedded Google Map. Ordering runs on the GloriaFood API.",
    highlights: [
      "React single-page app, hosted statically.",
      "Online ordering and payments through the GloriaFood API.",
      "Google Maps API integration for the location.",
      "Firebase used during development.",
    ],
    tech: ["React", "JavaScript", "CSS", "Firebase", "Google Maps API", "GloriaFood API"],
    demo: "https://pizzerialivorno.rs",
    code: "https://github.com/JoBaHP/react-livorno",
  },
  {
    slug: "crypto",
    category: "Web",
    title: "Crypto App",
    subtitle: "React · Redux Toolkit · Firebase",
    image: "/assets/projects/crypto.jpg",
    summary: "Cryptocurrency prices and news, with accounts and personal watch lists.",
    overview:
      "A React app that shows live cryptocurrency prices, charts and news from RapidAPI. Users can create an account with their email and save coins to a personal watch list stored in Cloud Firestore.",
    highlights: [
      "Redux Toolkit and RTK Query for API data.",
      "Firebase Authentication and Cloud Firestore for per-user watch lists.",
      "Client-side routing with React Router and an Ant Design UI.",
    ],
    tech: ["React", "Redux Toolkit", "Firebase", "React Router", "Ant Design", "RapidAPI"],
    demo: "https://cryptons-app.netlify.app/",
    code: "https://github.com/JoBaHP/crypto-app",
  },
  {
    slug: "agency",
    category: "Web",
    title: "Agency Website",
    subtitle: "React · SASS",
    image: "/assets/projects/agency.jpg",
    summary: "Marketing website for a digital agency, with a theme switcher and contact form.",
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
    image: "/assets/projects/blogmart.jpg",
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

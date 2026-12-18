import {
  Briefcase,
  Code2,
  Database,
  Layers,
  Rocket,
  Server,
  ShoppingCart,
  Zap,
  type LucideIcon,
} from "lucide-react";

export type AboutStat = {
  value: string;
  label: string;
  detail: string;
  icon: LucideIcon;
};

export type ExpertiseItem = {
  icon: LucideIcon;
  title: string;
  summary: string;
  stack: string;
  accent: string;
};

export type HighlightItem = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const ABOUT_STATS: AboutStat[] = [
  {
    value: "2+",
    label: "Years Experience",
    detail: "Full-stack engineering",
    icon: Briefcase,
  },
  {
    value: "10+",
    label: "Projects Shipped",
    detail: "Production & client builds",
    icon: Code2,
  },
  {
    value: "MERN+",
    label: "Core Stack",
    detail: "Next.js, TypeScript, SQL",
    icon: Layers,
  },
  {
    value: "SaaS",
    label: "Domain Focus",
    detail: "ERP, LIMS & E-Commerce",
    icon: Rocket,
  },
];

export const ABOUT_HIGHLIGHTS: HighlightItem[] = [
  {
    icon: Rocket,
    title: "Multi-Tenant SaaS & ERP",
    description: "School ERP and diagnostic LIMS platforms built with RBAC.",
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce Platforms",
    description: "Full storefronts, order pipelines, payments, and admin panels.",
  },
  {
    icon: Zap,
    title: "Real-Time Workflows",
    description: "Socket.io live updates, WhatsApp alerts, and REST APIs.",
  },
];

export const ABOUT_EXPERTISE: ExpertiseItem[] = [
  {
    icon: Code2,
    title: "Frontend Engineering",
    summary: "Responsive, accessible interfaces built for speed and maintainability.",
    stack: "React.js · Next.js · TypeScript · Tailwind CSS · Redux Toolkit",
    accent: "text-sky-500 bg-sky-500/10 border-sky-500/20",
  },
  {
    icon: Server,
    title: "Backend & APIs",
    summary: "Secure REST services, authentication, and role-based workflows.",
    stack: "Node.js · Express.js · JWT · RBAC · Socket.io",
    accent: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
  },
  {
    icon: Database,
    title: "Database & ORM",
    summary: "Relational and NoSQL schemas tuned for real production traffic.",
    stack: "MySQL · MongoDB · Prisma · Mongoose · Indexing",
    accent: "text-teal-500 bg-teal-500/10 border-teal-500/20",
  },
  {
    icon: Layers,
    title: "Cloud & Deployment",
    summary: "Linux VPS hosting, reverse proxies, and automated CI/CD releases.",
    stack: "AWS S3 · Docker · Nginx · PM2 · GitHub Actions",
    accent: "text-amber-500 bg-amber-500/10 border-amber-500/20",
  },
];
import {
  Braces,
  Cloud,
  Code2,
  Database,
  GitBranch,
  Layout,
  Server,
  type LucideIcon,
} from "lucide-react";

export type HeroSkill = {
  id: string;
  name: string;
  role: string;
  description: string;
  icon: LucideIcon;
  accent: string;
  usedIn: string[];
};

export const HERO_SKILLS: HeroSkill[] = [
  {
    id: "react",
    name: "React.js",
    role: "Frontend",
    description: "Component architecture, hooks, and predictable UI state.",
    icon: Code2,
    accent: "text-sky-400",
    usedIn: ["Mithla Lab LIMS", "School ERP", "Magbee Storefront"],
  },
  {
    id: "nextjs",
    name: "Next.js",
    role: "Full Stack",
    description: "App Router, SSR/SSG, SEO-ready web apps, and API routes.",
    icon: Layout,
    accent: "text-foreground",
    usedIn: ["School ERP SaaS", "SS Infotech", "Doctor AC Services"],
  },
  {
    id: "typescript",
    name: "TypeScript",
    role: "Type Safety",
    description: "Strict contracts across frontend views and backend payloads.",
    icon: Braces,
    accent: "text-blue-400",
    usedIn: ["School ERP SaaS", "Magbee Platform", "Mithla Lab"],
  },
  {
    id: "nodejs",
    name: "Node.js",
    role: "Backend",
    description: "Express REST APIs, JWT auth, RBAC, and real-time events.",
    icon: Server,
    accent: "text-emerald-400",
    usedIn: ["Mithla Lab API", "Magbee API", "School ERP API"],
  },
  {
    id: "mongodb",
    name: "MongoDB",
    role: "NoSQL",
    description: "Document modeling, aggregation pipelines, and indexing.",
    icon: Database,
    accent: "text-green-400",
    usedIn: ["Mithla Lab", "Restaurant POS", "Student Admittance"],
  },
  {
    id: "mysql",
    name: "MySQL",
    role: "Relational",
    description: "Normalized schemas, Prisma ORM, and query optimization.",
    icon: Database,
    accent: "text-cyan-400",
    usedIn: ["School ERP SaaS", "Magbee E-Commerce", "Mithla Lab"],
  },
  {
    id: "aws",
    name: "AWS & VPS",
    role: "Cloud",
    description: "S3 storage, Nginx reverse proxies, PM2, and Linux deploys.",
    icon: Cloud,
    accent: "text-amber-400",
    usedIn: ["Magbee Media (S3)", "EC2 & Nginx Deployments"],
  },
  {
    id: "git",
    name: "Git & CI/CD",
    role: "Workflow",
    description: "Feature branching, code reviews, and automated releases.",
    icon: GitBranch,
    accent: "text-orange-400",
    usedIn: ["Magarita Tech", "SS Infotech", "Vercel Deployments"],
  },
];

export const HERO_SOCIALS = [
  { label: "GitHub", href: "https://github.com/mdfaizy" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/mdgmfaizy2002/" },
  { label: "Email", href: "mailto:mdgmfaizy@gmail.com" },
] as const;

export const RESUME_ASSET = {
  pdfUrl: "/resume.pdf",
  pdfFilename: "MD_Gul_Moajjam_Faizy_Resume.pdf",
} as const;

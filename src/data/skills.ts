import {
  Monitor,
  Server,
  Database,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export type SkillCategoryId = "all" | "frontend" | "backend" | "database" | "tools";

export type SkillGroup = {
  id: Exclude<SkillCategoryId, "all">;
  icon: LucideIcon;
  title: string;
  description: string;
  accent: string;
  items: string[];
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "frontend",
    icon: Monitor,
    title: "Frontend Development",
    description: "Modern, responsive, and accessible user interfaces.",
    accent: "text-sky-500 bg-sky-500/10 border-sky-500/20",
    items: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Bootstrap",
      "Redux Toolkit",
      "Framer Motion",
    ],
  },
  {
    id: "backend",
    icon: Server,
    title: "Backend Development",
    description: "Scalable REST APIs, auth flows, and real-time services.",
    accent: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT Auth",
      "RBAC",
      "Multer",
      "Socket.io",
      "API Integration",
    ],
  },
  {
    id: "database",
    icon: Database,
    title: "Database & ORM",
    description: "Relational and NoSQL schema design and query tuning.",
    accent: "text-teal-500 bg-teal-500/10 border-teal-500/20",
    items: [
      "MySQL",
      "MongoDB",
      "Mongoose",
      "Prisma ORM",
      "SQL",
      "TypeORM",
      "Indexing",
      "Query Optimization",
    ],
  },
  {
    id: "tools",
    icon: Wrench,
    title: "Tools & Deployment",
    description: "Version control, cloud storage, and Linux VPS hosting.",
    accent: "text-amber-500 bg-amber-500/10 border-amber-500/20",
    items: [
      "Git",
      "GitHub",
      "GitHub Actions",
      "Docker",
      "AWS S3",
      "Cloudinary",
      "Nginx",
      "PM2",
      "Vercel",
      "Postman",
    ],
  },
];

export const CORE_STACK = [
  "React.js",
  "Next.js",
  "TypeScript",
  "Node.js",
  "MySQL",
  "MongoDB",
];
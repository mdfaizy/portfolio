export type ExperienceItem = {
  id: string;
  role: string;
  company: string;
  period: string;
  duration: string;
  type: "Full-time" | "Internship";
  location: string;
  current?: boolean;
  summary: string;
  achievements: string[];
  skills: string[];
};

export const experiences: ExperienceItem[] = [
  {
    id: "magarita-tech",
    role: "Full Stack MERN Developer",
    company: "Magarita Tech",
    period: "Nov 2024 – Present",
    duration: "2+ yrs",
    type: "Full-time",
    location: "New Delhi, India",
    current: true,
    summary:
      "Leading end-to-end development of production E-Commerce, School ERP, and healthcare SaaS platforms across web and API layers.",
    achievements: [
      "Architected and maintained production E-Commerce and SaaS applications using React.js, Next.js, TypeScript, Node.js, Express.js, MongoDB, and MySQL.",
      "Built multi-module School ERP workflows covering admissions, student records, attendance, fees, examinations, and role-based access control (RBAC).",
      "Engineered REST APIs with JWT authentication, AWS S3 file uploads, and third-party payment gateway integrations.",
      "Delivered full storefront and admin features including product catalogs, cart, wishlist, order pipelines, and analytics dashboards.",
      "Improved frontend and backend performance via reusable UI systems, pagination, API tuning, and database query optimization.",
      "Collaborated across Git-based workflows, code reviews, production debugging, and server deployments.",
    ],
    skills: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MySQL",
      "MongoDB",
      "Prisma",
      "AWS S3",
      "Socket.io",
    ],
  },
  {
    id: "ss-infotech",
    role: "Full Stack Developer Intern",
    company: "SS Infotech",
    period: "Mar 2024 – Sep 2024",
    duration: "7 mos",
    type: "Internship",
    location: "Remote",
    summary:
      "Contributed to responsive web applications and database-backed features from UI implementation through production release.",
    achievements: [
      "Developed responsive web applications using React.js, Next.js, TypeScript, and Tailwind CSS.",
      "Integrated REST APIs with MongoDB and MySQL for dynamic, data-driven application modules.",
      "Built reusable React components and standardized UI patterns to improve maintainability.",
      "Implemented authentication flows, form validation, API error handling, and mobile-first layouts.",
      "Partnered with senior engineers on debugging, code reviews, Git workflows, and deployments.",
    ],
    skills: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "MongoDB",
      "MySQL",
      "REST APIs",
      "Git",
    ],
  },
];

export const experienceHighlights = [
  { label: "Experience", value: "2+ Years" },
  { label: "Primary Domains", value: "SaaS & E-Commerce" },
  { label: "Core Stack", value: "MERN + Next.js" },
];
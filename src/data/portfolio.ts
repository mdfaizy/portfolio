import projectMagbee from "@/assets/project-magbee.jpg";
import projectSchoolERP from "@/assets/project-school-erp.jpg";
import projectMithlaLab from "@/assets/project-mithla-lab.jpg";

export interface CaseStudy {
  problem: string;
  solution: string;
  architecture: string;
  keyFeatures: string[];
  contributions: string[];
  challenges: string[];
}

export interface FeaturedProject {
  id: string;
  title: string;
  category: string;
  shortDescription: string;
  image: string;
  imageAlt: string;
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  featuredLabel: string;
  caseStudy: CaseStudy;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  duration: string;
  type: string;
  location: string;
  summary: string;
  responsibilities: string[];
  technologies: string[];
}

export const profile = {
  name: "MD GUL MOAJJAM FAIZY",
  shortBrand: "Faizy.dev",
  title: "Frontend & Full Stack Developer",
  headline: "Building Digital Experiences That Combine Design, Performance & Engineering.",
  summary:
    "Full Stack Developer with 2+ years of experience building modern, scalable web applications using React.js, Next.js, TypeScript, Node.js and modern database technologies.",
  coreStack: [
    "React.js",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Prisma",
    "MySQL",
    "MongoDB",
  ],
  availability: "Open to Frontend & Full Stack Developer opportunities",
  locations: ["Noida", "Delhi NCR", "Gurgaon", "Remote"],
  email: "mdgmfaizy@gmail.com",
  phone: "+91 7254065338",
  github: "https://github.com/mdfaizy",
  linkedin: "https://linkedin.com/in/mdgmfaizy",
  resumeUrl: "/resume.pdf",
  resumeFilename: "MD_Gul_Moajjam_Faizy_Resume.pdf",
} as const;

export const navLinks = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;

export const featuredProjects: FeaturedProject[] = [
  {
    id: "magbee-ecommerce",
    title: "Magbee E-Commerce Platform",
    category: "Full Stack E-Commerce Application",
    featuredLabel: "Production Storefront & Admin",
    shortDescription:
      "Full-stack e-commerce platform built with product and category management, cart and checkout flows, Razorpay payments, AWS S3 media storage, and an operations admin dashboard.",
    image: projectMagbee,
    imageAlt: "Magbee E-Commerce Platform product catalog and storefront interface",
    stack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redux Toolkit",
      "Razorpay",
      "AWS S3",
    ],
    liveUrl: "https://magbee.in",
    caseStudy: {
      problem:
        "Growing retail catalogs require a cohesive storefront and internal operations portal where inventory, categories, media assets, customer carts, and payment verification remain consistent across sessions.",
      solution:
        "Built a full-stack e-commerce application pairing a responsive React storefront and Redux Toolkit state layer with an Express/MongoDB REST API, Razorpay checkout verification, AWS S3 media uploads, and an admin management dashboard.",
      architecture:
        "Client UI in React.js with Redux Toolkit slices for catalog filters, cart, and auth state; Express.js REST API backed by MongoDB schemas for products, categories, users, and orders; direct object storage on AWS S3 and server-side Razorpay signature verification.",
      keyFeatures: [
        "Product and category catalog with search, filtering, and stock visibility",
        "Persistent shopping cart, wishlist, and multi-step checkout workflow",
        "Razorpay payment gateway integration with order status verification",
        "Admin dashboard for product CRUD, category setup, and order management",
        "Product image upload pipeline backed by AWS S3",
        "RESTful API integration with role-protected admin endpoints",
      ],
      contributions: [
        "Designed and implemented reusable React storefront and admin dashboard UI components.",
        "Managed global cart, wishlist, and filter state cleanly with Redux Toolkit.",
        "Built REST API endpoints in Node.js/Express.js with MongoDB persistence.",
        "Integrated AWS S3 image upload flows and Razorpay checkout/order confirmation.",
      ],
      challenges: [
        "Synchronizing optimistic cart updates with backend stock validation during checkout.",
        "Ensuring reliable product media uploads and clean error recovery for admin users.",
        "Structuring order and payment states to handle payment callbacks cleanly without duplicate orders.",
      ],
    },
  },
  {
    id: "school-erp-saas",
    title: "School ERP SaaS Platform",
    category: "Multi-Tenant SaaS Application",
    featuredLabel: "Multi-Tenant SaaS",
    shortDescription:
      "Multi-school SaaS platform engineered with strict role-based access control, student and teacher management, attendance, automated fee workflows, examinations, and subscription plans.",
    image: projectSchoolERP,
    imageAlt: "School ERP SaaS Platform admin dashboard showing attendance and fee analytics",
    stack: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Prisma ORM",
      "MySQL",
      "JWT",
      "Tailwind CSS",
    ],
    caseStudy: {
      problem:
        "Educational institutions often rely on fragmented spreadsheets and manual registers across admissions, attendance, fee collection, and exam publishing, creating data silos and administrative overhead.",
      solution:
        "Engineered a multi-tenant School ERP SaaS platform using Next.js, TypeScript, Node.js, Prisma ORM, and MySQL with isolated school data boundaries, role-specific dashboards, and automated billing and academic workflows.",
      architecture:
        "Type-safe Next.js + Tailwind CSS frontend communicating with modular Node.js/Express REST APIs, Prisma ORM over MySQL with tenant-scoped queries and relational indexing, JWT authentication with RBAC middleware, Socket.io notifications, and Razorpay test-environment billing.",
      keyFeatures: [
        "Multi-school tenant architecture with subscription and plan management",
        "Role-Based Access Control (Admin, Teacher, Parent, Student, Accountant, Transport)",
        "Student admissions, academic records, class, section, subject, and promotion workflows",
        "Daily attendance tracking and teacher management",
        "Automated fee generation, payment tracking, receipts, and Razorpay test integration",
        "Examination scheduling, grading, and result publishing",
      ],
      contributions: [
        "Built role-specific dashboard interfaces and complex data-entry forms in Next.js and TypeScript.",
        "Implemented JWT authentication and granular RBAC middleware across protected modules.",
        "Modeled relational entities in Prisma ORM and optimized MySQL queries with indexing.",
        "Developed automated fee, attendance, and real-time notification modules.",
      ],
      challenges: [
        "Enforcing strict tenant isolation and role permissions across six distinct user roles.",
        "Keeping relational queries fast across student, fee, and attendance joins using Prisma and MySQL indexes.",
        "Designing reusable form and table patterns capable of handling varied academic workflows.",
      ],
    },
  },
  {
    id: "mithla-lab",
    title: "Mithla Lab",
    category: "Laboratory Management Platform",
    featuredLabel: "Live Cloud LIMS",
    shortDescription:
      "Cloud-based Laboratory Information Management System (LIMS) streamlining patient registration, barcode sample tracking, test workflows, automated billing, and digital report delivery.",
    image: projectMithlaLab,
    imageAlt: "Mithla Lab cloud laboratory management software interface",
    stack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MySQL",
      "MongoDB",
      "REST APIs",
      "RBAC",
    ],
    liveUrl: "https://mithlalab.com/",
    caseStudy: {
      problem:
        "Diagnostic laboratories face frequent sample tracking delays, manual billing errors, and heavy patient follow-up calls when lab orders, reports, and multi-branch permissions are managed manually.",
      solution:
        "Developed a cloud-based Laboratory Information Management System enabling end-to-end digital operations from patient registration and barcode sample collection to lab reporting, automated invoicing, and WhatsApp/digital report delivery.",
      architecture:
        "React.js single-page application integrated with Node.js/Express REST APIs, hybrid MySQL/MongoDB persistence for structured billing/records and flexible lab test schemas, and multi-branch RBAC enforcement.",
      keyFeatures: [
        "Patient registration and diagnostic visit history management",
        "Barcode-based sample lifecycle tracking with real-time lab order status updates",
        "Structured test workflow and digital pathology report management",
        "Automated billing and invoice generation",
        "WhatsApp and digital report delivery workflows to reduce manual follow-ups",
        "Multi-branch RBAC for Admin, Receptionist, Lab Technician, Pathologist, and Billing roles",
      ],
      contributions: [
        "Built responsive React interfaces for patient intake, sample status tracking, and billing.",
        "Implemented REST API workflows connecting reception, lab processing, and report generation.",
        "Configured role-based access control across multi-branch laboratory operations.",
        "Contributed to database schema design and production debugging.",
      ],
      challenges: [
        "Maintaining accurate real-time sample state transitions from collection through pathologist sign-off.",
        "Separating branch-level operational access while giving admins unified visibility.",
        "Ensuring billing invoices and test reports stay tightly synchronized.",
      ],
    },
  },
];

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend",
    subtitle: "UI architecture, state management & responsive styling",
    items: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Redux Toolkit",
      "SCSS",
    ],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    subtitle: "Server-side logic, auth & ORM modeling",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT Authentication",
      "Prisma ORM",
      "TypeORM",
    ],
  },
  {
    id: "databases",
    title: "Databases",
    subtitle: "Relational & NoSQL schema design",
    items: ["MongoDB", "MySQL"],
  },
  {
    id: "cloud-devops",
    title: "Cloud, DevOps & Tools",
    subtitle: "Deployment, servers, storage & developer tooling",
    items: [
      "Git",
      "GitHub",
      "AWS S3",
      "Vercel",
      "VPS Deployment",
      "PM2",
      "Apache",
      "Nginx",
      "Postman",
      "VS Code",
      "AI Development Tools",
    ],
  },
];

export const experiences: ExperienceItem[] = [
  {
    company: "Magarita Tech",
    role: "Full Stack Developer",
    duration: "November 2024 – Present",
    type: "Full-time",
    location: "New Delhi",
    summary:
      "Building and maintaining production B2B SaaS and e-commerce web applications across frontend interfaces, backend APIs, databases, and cloud deployments.",
    responsibilities: [
      "Developing responsive, maintainable frontend applications using React.js, Next.js, and TypeScript.",
      "Building and maintaining RESTful APIs using Node.js and Express.js with validation and error handling.",
      "Implementing authentication and Role-Based Access Control (RBAC) across business and admin dashboard modules.",
      "Working with Prisma ORM, MySQL, and MongoDB for schema modeling, query optimization, and data integration.",
      "Handling production deployments, third-party integrations, and live issue debugging.",
    ],
    technologies: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "Prisma",
      "MySQL",
      "MongoDB",
      "AWS S3",
    ],
  },
  {
    company: "SS Infotech",
    role: "Software Developer Intern",
    duration: "March 2024 – September 2024",
    type: "Internship",
    location: "New Delhi",
    summary:
      "Contributed to end-to-end web application development with a focus on React.js interfaces, REST API integration, and production maintenance.",
    responsibilities: [
      "Developed modular React.js frontend components and responsive UI layouts.",
      "Integrated REST APIs and connected client views with backend database operations.",
      "Implemented form handling, validation, and authentication-aware UI flows.",
      "Collaborated with senior developers on debugging, code reviews, and application maintenance.",
    ],
    technologies: [
      "React.js",
      "JavaScript",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "MongoDB",
      "REST APIs",
      "Git",
    ],
  },
];

import projectStudent from "@/assets/project-student.jpg";
import projectRestaurant from "@/assets/project-restaurant.jpg";
import projectEcommerce from "@/assets/project-ecommerce.jpg";
import projectSSInfotech from "@/assets/project-ss.jpg";
import projectMagbee from "@/assets/project-magbee.jpg";
import projectSchoolERP from "@/assets/project-school-erp.jpg";
import projectDoctorAC from "@/assets/project-drac.jpg";
import projectMithlaLab from "@/assets/project-mithlalab.png";

export type ProjectCategory = "Full Stack" | "Frontend" | "Dashboard";
export type ProjectType = "Client Work" | "Personal Project";

export type ProjectCaseStudy = {
  problem: string;
  solution: string;
  architecture: string;
  features: string[];
  contributions: string[];
  challenges: string[];
};

export type Project = {
  id: string;
  title: string;
  description: string;
  image: string;
  stack: string[];
  category: ProjectCategory;
  type: ProjectType;
  demo: string;
  repo: string;
  featured?: boolean;
  highlight?: string;
  caseStudy: ProjectCaseStudy;
};

export const PROJECT_FILTERS = [
  "All",
  "Full Stack",
  "Frontend",
  "Dashboard",
] as const;

export type ProjectFilter = (typeof PROJECT_FILTERS)[number];

export const projects: Project[] = [
  {
    id: "mithla-lab",
    title: "Mithla Lab — Lab Management Software",
    description:
      "Cloud-based Laboratory Information Management System (LIMS) for patient registration, barcode sample tracking, automated billing, WhatsApp/digital report delivery, and multi-branch RBAC workflows.",
    image: projectMithlaLab,
    stack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MySQL",
      "MongoDB",
      "REST APIs",
      "RBAC",
      "Tailwind CSS",
    ],
    category: "Full Stack",
    type: "Client Work",
    demo: "https://www.mithlalab.com/",
    repo: "#",
    featured: true,
    highlight: "Live Cloud LIMS",
    caseStudy: {
      problem:
        "Diagnostic laboratories face sample tracking delays, manual billing errors, and high patient follow-up overhead when registration, reporting, and branch roles are managed manually.",
      solution:
        "Built a cloud-based LIMS platform uniting patient intake, barcode sample lifecycle tracking, test reporting, automated invoice generation, and WhatsApp/digital report delivery.",
      architecture:
        "React.js frontend communicating with Node.js/Express REST APIs, backed by MySQL and MongoDB persistence with role-based access control across multi-branch lab operations.",
      features: [
        "Patient registration and diagnostic order history",
        "Barcode-based sample lifecycle tracking with real-time status updates",
        "Test workflow and digital report generation",
        "Automated billing and invoice generation",
        "WhatsApp/digital report delivery workflows",
        "RBAC for Admin, Receptionist, Lab Technician, Pathologist, and Billing roles",
      ],
      contributions: [
        "Built responsive React UI modules for reception, sample status tracking, and billing.",
        "Implemented REST API workflows and role-based access middleware.",
        "Worked on database operations and production issue resolution.",
      ],
      challenges: [
        "Keeping sample state transitions synchronized from collection to pathologist sign-off.",
        "Isolating multi-branch permissions while giving admins consolidated visibility.",
      ],
    },
  },
  {
    id: "magbee-ecommerce",
    title: "Magbee E-Commerce Platform",
    description:
      "Full-stack e-commerce platform featuring product and category management, cart and checkout, Razorpay payment integration, AWS S3 image uploads, order tracking, and an admin dashboard.",
    image: projectMagbee,
    stack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redux Toolkit",
      "Razorpay",
      "AWS S3",
      "Tailwind CSS",
    ],
    category: "Full Stack",
    type: "Client Work",
    demo: "https://magbee.in",
    repo: "#",
    featured: true,
    highlight: "Storefront + Admin",
    caseStudy: {
      problem:
        "Retail storefronts need a reliable shopping experience tightly coupled with an internal admin portal for catalog, media, payment verification, and order management.",
      solution:
        "Delivered a full-stack e-commerce storefront and admin dashboard powered by Redux Toolkit state management, Node.js/Express REST APIs, MongoDB, AWS S3 uploads, and Razorpay checkout.",
      architecture:
        "React storefront with Redux Toolkit slices for catalog filters, cart, and wishlist; Express REST API with MongoDB persistence, AWS S3 object storage for product images, and Razorpay payment verification.",
      features: [
        "Product and category management with search and multi-criteria filtering",
        "Persistent shopping cart, wishlist, and checkout flow",
        "Razorpay payment integration and order verification",
        "Dedicated admin dashboard for products, categories, and order statuses",
        "Product image uploads stored on AWS S3",
      ],
      contributions: [
        "Built storefront catalog, product detail, cart, and admin management interfaces.",
        "Configured Redux Toolkit state flows and REST API integrations.",
        "Integrated AWS S3 product image uploads and Razorpay checkout workflows.",
      ],
      challenges: [
        "Preventing cart/stock mismatches during concurrent checkout sessions.",
        "Handling payment verification callbacks cleanly without duplicate order creation.",
      ],
    },
  },
  {
    id: "school-saas-erp",
    title: "School SaaS ERP Platform",
    description:
      "Multi-tenant School ERP SaaS platform for student admissions, teacher management, attendance, automated fee workflows, examinations, subscription plans, and strict role-based access control.",
    image: projectSchoolERP,
    stack: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "Prisma ORM",
      "MySQL",
      "JWT",
      "Tailwind CSS",
    ],
    category: "Full Stack",
    type: "Client Work",
    demo: "#",
    repo: "#",
    featured: true,
    highlight: "Multi-Tenant SaaS",
    caseStudy: {
      problem:
        "Schools often rely on disconnected spreadsheets across admissions, attendance, fee collection, and exam publishing, causing administrative bottlenecks.",
      solution:
        "Engineered a multi-tenant School ERP SaaS platform using Next.js, TypeScript, Node.js, Prisma ORM, and MySQL with isolated school boundaries and role-specific portals.",
      architecture:
        "Type-safe Next.js + Tailwind CSS UI paired with Node.js/Express REST APIs, Prisma ORM over indexed MySQL schemas, JWT + RBAC middleware, Socket.io notifications, and Razorpay test billing.",
      features: [
        "Multi-school tenant architecture and subscription plan management",
        "RBAC across Admin, Teacher, Parent, Student, Accountant, and Transport roles",
        "Student admission, academic records, class, section, subject, and promotion modules",
        "Attendance tracking and examination result publishing",
        "Automated fee generation, receipts, and Razorpay test-environment integration",
      ],
      contributions: [
        "Developed role-specific dashboards and data-entry modules in Next.js and TypeScript.",
        "Implemented JWT authentication and RBAC authorization across modules.",
        "Designed relational Prisma models and optimized MySQL queries with indexing.",
      ],
      challenges: [
        "Enforcing clean tenant scoping and role boundaries across six distinct user roles.",
        "Optimizing multi-table Prisma/MySQL queries across attendance and fee records.",
      ],
    },
  },
  {
    id: "ss-infotech-corporate",
    title: "SS Infotech — Corporate Website",
    description:
      "Responsive corporate website featuring service pages, product showcase, inquiry forms, WhatsApp integration, SEO-focused metadata, and a modern responsive UI.",
    image: projectSSInfotech,
    stack: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "MongoDB",
    ],
    category: "Frontend",
    type: "Client Work",
    demo: "https://ssinfotechservice.com",
    repo: "#",
    highlight: "SEO & Inquiries",
    caseStudy: {
      problem:
        "Needed a fast, search-friendly corporate presence to showcase IT services, capture client inquiries, and connect visitors quickly via WhatsApp.",
      solution:
        "Built a responsive Next.js corporate web application with structured service pages, inquiry handling, WhatsApp integration, and SEO metadata.",
      architecture:
        "Next.js frontend styled with Tailwind CSS and TypeScript, connected to Node.js/MongoDB inquiry endpoints.",
      features: [
        "Responsive service and product showcase pages",
        "Client inquiry form validation and submission",
        "WhatsApp quick-contact integration",
        "SEO-friendly heading and metadata structure",
      ],
      contributions: [
        "Designed and built responsive UI pages in Next.js, React, and Tailwind CSS.",
        "Integrated inquiry workflows and production deployment setup.",
      ],
      challenges: [
        "Keeping layout performance high across image-heavy service showcases on mobile.",
      ],
    },
  },
  {
    id: "doctor-ac-services",
    title: "Doctor AC Services",
    description:
      "Modern service-booking web application with online booking flow, service catalog management, WhatsApp integration, and mobile-first responsive UX.",
    image: projectDoctorAC,
    stack: ["Next.js", "React.js", "TypeScript", "Tailwind CSS"],
    category: "Frontend",
    type: "Client Work",
    demo: "https://doctor-ac-services-client-y9xd.vercel.app/",
    repo: "#",
    highlight: "Booking Flow",
    caseStudy: {
      problem:
        "Local appliance repair customers needed an intuitive mobile experience to browse repair services and schedule bookings without friction.",
      solution:
        "Developed a responsive service-booking site in Next.js and TypeScript with clear service categories, booking flow, and WhatsApp support.",
      architecture:
        "Next.js + TypeScript client deployed on Vercel with responsive Tailwind CSS components.",
      features: [
        "Service listing and pricing overview",
        "Guided online service booking workflow",
        "WhatsApp direct booking integration",
        "Mobile-first responsive layout",
      ],
      contributions: [
        "Built the complete frontend booking experience and deployed on Vercel.",
      ],
      challenges: [
        "Streamlining the multi-step service selection flow for mobile users.",
      ],
    },
  },
  {
    id: "restaurant-management",
    title: "Restaurant Management System",
    description:
      "Full-stack restaurant POS and operations application covering order management, table status, inventory, billing, dashboards, and real-time order updates via Socket.io.",
    image: projectRestaurant,
    stack: [
      "React.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.io",
      "Tailwind CSS",
    ],
    category: "Full Stack",
    type: "Personal Project",
    demo: "#",
    repo: "#",
    highlight: "Realtime POS",
    caseStudy: {
      problem:
        "Coordinating table occupancy, kitchen order updates, inventory, and billing manually creates delays during peak dining hours.",
      solution:
        "Created a MERN + Socket.io restaurant management and POS app pushing real-time order status updates across dining and kitchen views.",
      architecture:
        "React + TypeScript SPA connected to Express/MongoDB REST APIs and Socket.io event channels.",
      features: [
        "Table status and dine-in/takeaway order tracking",
        "Real-time kitchen order notifications via Socket.io",
        "Inventory tracking and automated bill generation",
        "Operations overview dashboard",
      ],
      contributions: [
        "Implemented full-stack React UI, Express REST APIs, MongoDB schemas, and Socket.io events.",
      ],
      challenges: [
        "Keeping live order states synchronized across multiple connected POS views.",
      ],
    },
  },
  {
    id: "ecommerce-dashboard",
    title: "E-Commerce Dashboard",
    description:
      "Responsive administration dashboard for product CRUD operations, sales analytics charts, order tracking, and centralized state management with Redux Toolkit.",
    image: projectEcommerce,
    stack: ["React.js", "Redux Toolkit", "Recharts", "Tailwind CSS"],
    category: "Dashboard",
    type: "Personal Project",
    demo: "#",
    repo: "#",
    highlight: "Analytics Suite",
    caseStudy: {
      problem:
        "Store administrators need a unified dashboard to inspect sales trends, manage product catalogs, and track order metrics efficiently.",
      solution:
        "Built a responsive admin dashboard with interactive Recharts visualizations, product CRUD views, and centralized Redux Toolkit state.",
      architecture:
        "React SPA utilizing Redux Toolkit slices for inventory/order state and Recharts for responsive analytics.",
      features: [
        "Interactive revenue and order analytics charts",
        "Product management CRUD workflows",
        "Centralized state via Redux Toolkit",
        "Responsive sidebar and data table views",
      ],
      contributions: [
        "Built dashboard layouts, chart components, and Redux state management.",
      ],
      challenges: [
        "Keeping data tables and charts responsive across tablet and mobile breakpoints.",
      ],
    },
  },
  {
    id: "student-admittance",
    title: "Student Admittance System",
    description:
      "End-to-end MERN application streamlining student admission workflows including application submission, review pipelines, enrollment tracking, and record management.",
    image: projectStudent,
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    category: "Full Stack",
    type: "Personal Project",
    demo: "#",
    repo: "#",
    caseStudy: {
      problem:
        "Manual admission tracking makes it hard for institutions to review applicant forms, verify eligibility, and finalize enrollments cleanly.",
      solution:
        "Built a MERN stack application covering applicant form submission, status tracking, reviewer approval workflows, and enrollment records.",
      architecture:
        "React frontend backed by Node.js/Express REST endpoints and MongoDB document models.",
      features: [
        "Online student admission application forms",
        "Application review and approval status pipeline",
        "Enrollment record management",
      ],
      contributions: [
        "Developed frontend form workflows, Express APIs, and MongoDB schemas.",
      ],
      challenges: [
        "Validating multi-field applicant payloads cleanly on both client and server.",
      ],
    },
  },
];

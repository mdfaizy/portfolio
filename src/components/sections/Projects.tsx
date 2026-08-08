// import { useMemo, useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { ExternalLink, Github, Lock } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import projectStudent from "@/assets/project-student.jpg";
// import projectRestaurant from "@/assets/project-restaurant.jpg";
// import projectEcommerce from "@/assets/project-ecommerce.jpg";
// import projectSSInfotech from "@/assets/project-ss-image.png";
// import projectMagbee from "@/assets/e-commerce-pro-image.png";
// import projectSchoolERP from "@/assets/erp-image.png";
// import projectDoctorAC from "@/assets/project-drac-image.png";

// type Project = {
//   title: string;
//   description: string;
//   image: string;
//   stack: string[];
//   category: "Full Stack" | "Frontend" | "Dashboard";
//   type: "Client Work" | "Personal Project";
//   demo: string;
//   repo: string; // "#" means private/unavailable
// };

// const projects: Project[] = [
//   {
//     title: "Magbee E-Commerce Platform",
//     description:
//       "A full-featured e-commerce platform with product catalog, category management, authentication, shopping cart, wishlist, order management, secure payment integration, and an admin dashboard.",
//     image: projectMagbee,
//     stack: ["Next.js", "React.js", "TypeScript", "Node.js", "Express.js", "MySQL", "Redux Toolkit", "Tailwind CSS", "AWS S3"],
//     category: "Full Stack",
//     type: "Client Work",
//     demo: "https://magbee.in",
//     repo: "#",
//   },
//   {
//     title: "SS Infotech - Corporate Website",
//     description:
//       "A modern corporate website for SS Infotech featuring product showcase, service pages, WhatsApp integration, inquiry forms, SEO optimization, and a fully responsive design.",
//     image: projectSSInfotech,
//     stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "MongoDB"],
//     category: "Frontend",
//     type: "Client Work",
//     demo: "https://ssinfotechservice.com",
//     repo: "#",
//   },
//   {
//     title: "School SaaS ERP Platform",
//     description:
//       "A comprehensive School ERP SaaS platform for managing students, teachers, attendance, admissions, fees, exams, timetables, and academic records with role-based access control and a responsive admin dashboard.",
//     image: projectSchoolERP,
//     stack: ["Next.js", "React.js", "TypeScript", "Node.js", "Express.js", "MySQL", "Redux Toolkit", "Tailwind CSS", "JWT Authentication", "REST APIs"],
//     category: "Full Stack",
//     type: "Client Work",
//     demo: "https://your-demo-link.com",
//     repo: "#",
//   },
//   {
//     title: "Student Admittance System",
//     description: "End-to-end MERN platform for application, review and enrollment workflows.",
//     image: projectStudent,
//     stack: ["React", "Node.js", "Express", "MongoDB", "Tailwind"],
//     category: "Full Stack",
//     type: "Personal Project",
//     demo: "#",
//     repo: "#",
//   },
//   {
//     title: "Restaurant Management System",
//     description: "Order, table and inventory management with real-time analytics.",
//     image: projectRestaurant,
//     stack: ["React", "TypeScript", "MongoDB", "Express", "Tailwind"],
//     category: "Full Stack",
//     type: "Personal Project",
//     demo: "#",
//     repo: "#",
//   },
//   {
//     title: "E-commerce Dashboard",
//     description: "Admin dashboard with charts, product CRUD and Redux Toolkit state.",
//     image: projectEcommerce,
//     stack: ["React", "Redux Toolkit", "Recharts", "Tailwind"],
//     category: "Dashboard",
//     type: "Personal Project",
//     demo: "#",
//     repo: "#",
//   },
//   {
//     title: "Doctor AC Services",
//     description:
//       "A modern Frontend AC service booking platform with online booking, service management, WhatsApp integration, and responsive UI.",
//     image: projectDoctorAC,
//     stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
//     category: "Frontend",
//     type: "Client Work",
//     demo: "https://doctor-ac-services-client-y9xd.vercel.app/",
//     repo: "#",
//   },
// ];

// const filters = ["All", "Full Stack", "Frontend", "Dashboard"] as const;
// type Filter = (typeof filters)[number];

// const Projects = () => {
//   const [filter, setFilter] = useState<Filter>("All");
//   const [showAll, setShowAll] = useState(false);

//   const filteredProjects = useMemo(() => {
//     return filter === "All" ? projects : projects.filter((p) => p.category === filter);
//   }, [filter]);

//   const visible = showAll ? filteredProjects : filteredProjects.slice(0, 3);

//   return (
//     <section id="projects" className="relative py-24 sm:py-32 bg-gradient-mesh">
//       <div className="container">
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, margin: "-100px" }}
//           transition={{ duration: 0.6 }}
//           className="max-w-3xl mb-10"
//         >
//           <p className="font-mono text-xs uppercase tracking-widest text-primary mb-3">
//             04 — Projects
//           </p>
//           <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
//             Selected <span className="text-gradient">work</span>
//           </h2>
//           <p className="text-lg text-muted-foreground">
//             A few projects I'm proud of. More on GitHub.
//           </p>
//         </motion.div>

//         <div className="flex flex-wrap gap-2 mb-10">
//           {filters.map((f) => (
//             <button
//               key={f}
//               onClick={() => {
//                 setFilter(f);
//                 setShowAll(false);
//               }}
//               className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-smooth ${
//                 filter === f
//                   ? "bg-gradient-primary text-primary-foreground border-transparent shadow-elegant"
//                   : "bg-card text-muted-foreground border-border/50 hover:text-foreground hover:border-primary/40"
//               }`}
//             >
//               {f}
//             </button>
//           ))}
//         </div>

//         <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
//           <AnimatePresence mode="popLayout">
//             {visible.map((p) => (
//               <motion.article
//                 layout
//                 key={p.title}
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 exit={{ opacity: 0, y: -10 }}
//                 transition={{ duration: 0.4 }}
//                 className="group rounded-2xl overflow-hidden bg-card border border-border/50 shadow-card hover:shadow-elegant hover:-translate-y-1 transition-smooth"
//               >
//                 <div className="relative h-[280px] overflow-hidden bg-secondary flex items-center justify-center">
//                   <img
//                     src={p.image}
//                     alt={p.title}
//                     className="w-full h-full object-contain group-hover:scale-105 transition-all duration-300"
//                   />
//                   <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent opacity-0 group-hover:opacity-100 transition-smooth" />
//                 </div>
//                 <div className="p-6">
//                   <div className="flex items-center justify-between gap-2 mb-1.5">
//                     <h3 className="font-semibold text-lg">{p.title}</h3>
//                     <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
//                       {p.category}
//                     </span>
//                   </div>
//                   <span
//                     className={`inline-block mb-3 px-2 py-0.5 rounded-full text-[10px] font-semibold ${
//                       p.type === "Client Work"
//                         ? "bg-primary/10 text-primary"
//                         : "bg-secondary text-secondary-foreground"
//                     }`}
//                   >
//                     {p.type}
//                   </span>
//                   <p className="text-sm text-muted-foreground mb-4">{p.description}</p>
//                   <ul className="flex flex-wrap gap-1.5 mb-5">
//                     {p.stack.map((s) => (
//                       <li
//                         key={s}
//                         className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-secondary text-secondary-foreground"
//                       >
//                         {s}
//                       </li>
//                     ))}
//                   </ul>
//                   <div className="flex gap-2">
//                     {p.demo !== "#" ? (
//                       <Button asChild size="sm" variant="outline" className="flex-1">
//                         <a href={p.demo} target="_blank" rel="noreferrer">
//                           <ExternalLink className="h-3.5 w-3.5 mr-1" /> Demo
//                         </a>
//                       </Button>
//                     ) : (
//                       <Button size="sm" variant="outline" className="flex-1" disabled>
//                         <ExternalLink className="h-3.5 w-3.5 mr-1" /> Demo unavailable
//                       </Button>
//                     )}
//                     {p.repo !== "#" ? (
//                       <Button asChild size="sm" variant="ghost" className="flex-1">
//                         <a href={p.repo} target="_blank" rel="noreferrer">
//                           <Github className="h-3.5 w-3.5 mr-1" /> Code
//                         </a>
//                       </Button>
//                     ) : (
//                       <Button size="sm" variant="ghost" className="flex-1" disabled>
//                         <Lock className="h-3.5 w-3.5 mr-1" /> Private
//                       </Button>
//                     )}
//                   </div>
//                 </div>
//               </motion.article>
//             ))}
//           </AnimatePresence>
//         </motion.div>
//         {filteredProjects.length > 3 && (
//           <div className="flex justify-center mt-12">
//             <Button
//               onClick={() => setShowAll(!showAll)}
//               className="px-8 py-6 rounded-full bg-gradient-primary text-primary-foreground hover:scale-105 transition-all"
//             >
//               {showAll ? "Show Less" : "View More Projects"}
//             </Button>
//           </div>
//         )}
//       </div>
//     </section>
//   );
// };

// export default Projects;


import { useMemo, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ExternalLink,
  Github,
  Lock,
  ArrowUpRight,
  FolderKanban,
  Layers3,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import projectStudent from "@/assets/project-student.jpg";
import projectRestaurant from "@/assets/project-restaurant.jpg";
import projectEcommerce from "@/assets/project-ecommerce.jpg";
import projectSSInfotech from "@/assets/project-ss-image.png";
import projectMagbee from "@/assets/e-commerce-pro-image.png";
import projectSchoolERP from "@/assets/erp-image.png";
import projectDoctorAC from "@/assets/project-drac-image.png";

// ============================================================================
// TYPES
// ============================================================================

type ProjectCategory = "Full Stack" | "Frontend" | "Dashboard";

type ProjectType = "Client Work" | "Personal Project";

type Project = {
  title: string;
  description: string;
  image: string;
  stack: string[];
  category: ProjectCategory;
  type: ProjectType;
  demo: string;
  repo: string;
  featured?: boolean;
};

// ============================================================================
// PROJECT DATA
// ============================================================================

const projects: Project[] = [
  {
    title: "Magbee E-Commerce Platform",
    description:
      "A full-stack e-commerce platform with product catalog, category management, authentication, cart, wishlist, order management, payment integration, and a dedicated admin dashboard.",
    image: projectMagbee,
    stack: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MySQL",
      "Redux Toolkit",
      "Tailwind CSS",
      "AWS S3",
    ],
    category: "Full Stack",
    type: "Client Work",
    demo: "https://magbee.in",
    repo: "#",
    featured: true,
  },

  {
    title: "School SaaS ERP Platform",
    description:
      "A multi-module School ERP platform for managing students, teachers, admissions, attendance, fees, examinations, timetables, academic records, and role-based access.",
    image: projectSchoolERP,
    stack: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MySQL",
      "Prisma",
      "Redux Toolkit",
      "Tailwind CSS",
      "JWT",
      "REST APIs",
    ],
    category: "Full Stack",
    type: "Client Work",
    demo: "https://your-demo-link.com",
    repo: "#",
    featured: true,
  },

  {
    title: "SS Infotech - Corporate Website",
    description:
      "A responsive corporate website featuring service pages, product showcase, inquiry forms, WhatsApp integration, SEO-focused structure, and modern responsive UI.",
    image: projectSSInfotech,
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "MongoDB",
    ],
    category: "Frontend",
    type: "Client Work",
    demo: "https://ssinfotechservice.com",
    repo: "#",
    featured: true,
  },

  {
    title: "Restaurant Management System",
    description:
      "A full-stack restaurant management and POS application covering order management, table management, inventory, billing, dashboards, and real-time order updates.",
    image: projectRestaurant,
    stack: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Socket.io",
      "Tailwind",
    ],
    category: "Full Stack",
    type: "Personal Project",
    demo: "#",
    repo: "#",
  },

  {
    title: "Student Admittance System",
    description:
      "An end-to-end MERN application for student admission workflows including application submission, review, enrollment, and related management features.",
    image: projectStudent,
    stack: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Tailwind",
    ],
    category: "Full Stack",
    type: "Personal Project",
    demo: "#",
    repo: "#",
  },

  {
    title: "E-Commerce Dashboard",
    description:
      "A responsive administration dashboard for product management, CRUD operations, analytics, charts, and centralized application state using Redux Toolkit.",
    image: projectEcommerce,
    stack: [
      "React",
      "Redux Toolkit",
      "Recharts",
      "Tailwind",
    ],
    category: "Dashboard",
    type: "Personal Project",
    demo: "#",
    repo: "#",
  },

  {
    title: "Doctor AC Services",
    description:
      "A modern service-booking website with online booking flow, service management, WhatsApp integration, and responsive user experience.",
    image: projectDoctorAC,
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
    ],
    category: "Frontend",
    type: "Client Work",
    demo: "https://doctor-ac-services-client-y9xd.vercel.app/",
    repo: "#",
  },
];

// ============================================================================
// FILTERS
// ============================================================================

const filters = [
  "All",
  "Full Stack",
  "Frontend",
  "Dashboard",
] as const;

type Filter = (typeof filters)[number];

// ============================================================================
// PROJECT CARD
// ============================================================================

type ProjectCardProps = {
  project: Project;
  index: number;
  shouldReduceMotion: boolean;
};

const ProjectCard = ({
  project,
  index,
  shouldReduceMotion,
}: ProjectCardProps) => {
  const isClientWork = project.type === "Client Work";
  const hasDemo = project.demo !== "#";
  const hasRepo = project.repo !== "#";

  return (
    <motion.article
      layout
      initial={{
        opacity: 0,
        y: shouldReduceMotion ? 0 : 25,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      exit={{
        opacity: 0,
        y: shouldReduceMotion ? 0 : -15,
      }}
      transition={{
        duration: 0.4,
        delay: shouldReduceMotion ? 0 : index * 0.05,
      }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/60 bg-card/70 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-elegant"
    >
      {/* ================================================================
          IMAGE
      ================================================================ */}

      <div className="relative h-56 overflow-hidden bg-secondary sm:h-60">
        <img
          src={project.image}
          alt={`${project.title} project preview`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />

        {/* Image overlay */}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-70" />

        {/* Project category */}

        <div className="absolute left-4 top-4">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-background/75 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-foreground backdrop-blur-md">
            <Layers3 className="h-3 w-3 text-primary" />

            {project.category}
          </span>
        </div>

        {/* Client / Personal badge */}

        <div className="absolute right-4 top-4">
          <span
            className={`rounded-full border px-3 py-1.5 text-[10px] font-semibold backdrop-blur-md ${
              isClientWork
                ? "border-primary/20 bg-primary/90 text-primary-foreground"
                : "border-border/50 bg-background/75 text-muted-foreground"
            }`}
          >
            {project.type}
          </span>
        </div>

        {/* Featured */}

        {project.featured && (
          <div className="absolute bottom-4 left-4">
            <span className="rounded-full bg-background/80 px-3 py-1 text-[10px] font-medium text-foreground backdrop-blur-md">
              Featured Project
            </span>
          </div>
        )}
      </div>

      {/* ================================================================
          CONTENT
      ================================================================ */}

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {/* Title */}

        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-bold tracking-tight text-foreground">
            {project.title}
          </h3>

          {hasDemo && (
            <ArrowUpRight
              className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
              aria-hidden="true"
            />
          )}
        </div>

        {/* Description */}

        <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted-foreground">
          {project.description}
        </p>

        {/* ================================================================
            TECHNOLOGIES
        ================================================================ */}

        <div className="mt-5">
          <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground/70">
            Tech Stack
          </p>

          <div className="flex flex-wrap gap-1.5">
            {project.stack.slice(0, 7).map((technology) => (
              <span
                key={technology}
                className="rounded-md border border-border/60 bg-background/50 px-2.5 py-1 text-[10px] font-medium text-muted-foreground transition-colors duration-200 hover:border-primary/30 hover:bg-primary/5 hover:text-primary"
              >
                {technology}
              </span>
            ))}

            {project.stack.length > 7 && (
              <span className="rounded-md border border-border/60 bg-background/50 px-2.5 py-1 text-[10px] font-medium text-muted-foreground">
                +{project.stack.length - 7}
              </span>
            )}
          </div>
        </div>

        {/* ================================================================
            ACTIONS
        ================================================================ */}

        <div className="mt-auto flex gap-2 border-t border-border/60 pt-5">
          {hasDemo ? (
            <Button
              asChild
              size="sm"
              className="flex-1"
            >
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} live project`}
              >
                <ExternalLink
                  className="mr-1.5 h-3.5 w-3.5"
                  aria-hidden="true"
                />

                Live Demo
              </a>
            </Button>
          ) : (
            <Button
              size="sm"
              variant="outline"
              disabled
              className="flex-1"
            >
              <Lock
                className="mr-1.5 h-3.5 w-3.5"
                aria-hidden="true"
              />

              Private
            </Button>
          )}

          {hasRepo ? (
            <Button
              asChild
              size="sm"
              variant="outline"
              className="flex-1"
            >
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} source code`}
              >
                <Github
                  className="mr-1.5 h-3.5 w-3.5"
                  aria-hidden="true"
                />

                Code
              </a>
            </Button>
          ) : (
            <Button
              size="sm"
              variant="ghost"
              disabled
              className="flex-1"
            >
              <Lock
                className="mr-1.5 h-3.5 w-3.5"
                aria-hidden="true"
              />

              Private Code
            </Button>
          )}
        </div>
      </div>
    </motion.article>
  );
};

// ============================================================================
// MAIN COMPONENT
// ============================================================================

const Projects = () => {
  const [filter, setFilter] = useState<Filter>("All");
  const [showAll, setShowAll] = useState(false);

  const shouldReduceMotion = useReducedMotion();

  // --------------------------------------------------------------------------
  // Filter projects
  // --------------------------------------------------------------------------

  const filteredProjects = useMemo(() => {
    if (filter === "All") {
      return projects;
    }

    return projects.filter(
      (project) => project.category === filter,
    );
  }, [filter]);

  // --------------------------------------------------------------------------
  // Visible projects
  // --------------------------------------------------------------------------

  const visibleProjects = showAll
    ? filteredProjects
    : filteredProjects.slice(0, 6);

  // --------------------------------------------------------------------------
  // Filter handler
  // --------------------------------------------------------------------------

  const handleFilterChange = (nextFilter: Filter) => {
    setFilter(nextFilter);
    setShowAll(false);
  };

  return (
    <section
      id="projects"
      className="relative overflow-hidden py-20 sm:py-24 lg:py-28"
    >
      {/* ================================================================
          BACKGROUND
      ================================================================ */}

      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[10%] top-20 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />

        <div className="absolute bottom-10 right-[10%] h-80 w-80 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="container mx-auto px-4">
        {/* ================================================================
            HEADER
        ================================================================ */}

        <motion.div
          initial={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            margin: "-100px",
          }}
          transition={{
            duration: 0.6,
          }}
          className="mb-10 max-w-3xl"
        >
          {/* Label */}

          <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 font-mono text-xs tracking-widest text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />

            04 — PROJECTS
          </p>

          {/* Heading */}

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Selected{" "}
            <span className="bg-gradient-to-r from-primary via-primary-glow to-primary bg-clip-text text-transparent">
              Work
            </span>
          </h2>

          {/* Description */}

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            A selection of production-oriented applications and projects
            built across E-Commerce, SaaS, business applications, and
            modern web platforms.
          </p>
        </motion.div>

        {/* ================================================================
            FILTERS
        ================================================================ */}

        <div className="mb-10 flex flex-wrap items-center gap-2">
          {filters.map((item) => {
            const active = filter === item;

            return (
              <button
                key={item}
                type="button"
                onClick={() => handleFilterChange(item)}
                aria-pressed={active}
                className={`rounded-full border px-4 py-2 text-xs font-medium transition-all duration-200 ${
                  active
                    ? "border-primary bg-primary text-primary-foreground shadow-sm"
                    : "border-border/60 bg-card text-muted-foreground hover:border-primary/30 hover:bg-primary/5 hover:text-foreground"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        {/* ================================================================
            PROJECT GRID
        ================================================================ */}

        <motion.div
          layout
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={index}
                shouldReduceMotion={Boolean(shouldReduceMotion)}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* ================================================================
            EMPTY STATE
        ================================================================ */}

        {filteredProjects.length === 0 && (
          <div className="rounded-2xl border border-dashed border-border/60 bg-card/40 p-12 text-center">
            <FolderKanban className="mx-auto h-8 w-8 text-muted-foreground" />

            <p className="mt-3 text-sm text-muted-foreground">
              No projects found in this category.
            </p>
          </div>
        )}

        {/* ================================================================
            VIEW MORE
        ================================================================ */}

        {filteredProjects.length > 6 && (
          <motion.div
            initial={{
              opacity: 0,
              y: shouldReduceMotion ? 0 : 15,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.4,
            }}
            className="mt-10 flex justify-center"
          >
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowAll((current) => !current)}
              className="rounded-full px-7"
            >
              {showAll ? "Show Less" : "View More Projects"}
            </Button>
          </motion.div>
        )}

        {/* ================================================================
            GITHUB CTA
        ================================================================ */}

        <motion.div
          initial={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.5,
            delay: shouldReduceMotion ? 0 : 0.15,
          }}
          className="mt-10"
        >
          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-border/60 bg-card/40 p-5 backdrop-blur-sm sm:flex-row sm:items-center sm:p-6">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                <Github
                  className="h-5 w-5"
                  aria-hidden="true"
                />
              </div>

              <div>
                <p className="text-sm font-semibold">
                  More projects on GitHub
                </p>

                <p className="text-xs text-muted-foreground">
                  Explore additional experiments and personal projects.
                </p>
              </div>
            </div>

            <Button
              asChild
              variant="outline"
              size="sm"
              className="rounded-full"
            >
              <a
                href="https://github.com/mdfaizy"
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit GitHub
                <ArrowUpRight
                  className="ml-1.5 h-3.5 w-3.5"
                  aria-hidden="true"
                />
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
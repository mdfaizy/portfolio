// import { motion } from "framer-motion";
// import {
//   Monitor,
//   Server,
//   Database,
//   Wrench,
// } from "lucide-react";
// const groups = [
//   {
//     icon: Monitor,
//     title: "Frontend",
//     items: [
//       "React.js",
//       "Next.js",
//       "TypeScript",
//       "JavaScript",
//       "HTML5",
//       "CSS3",
//       "Tailwind CSS",
//       "Bootstrap",
//       "Redux Toolkit",
//       "Framer Motion",
//     ],
//   },
//   {
//     title: "Backend",
//     items: [
//       "Node.js",
//       "Express.js",
//       "REST APIs",
//       "JWT Authentication",
//       "Role-Based Access Control",
//       "API Integration",
//       "Multer",
//     ],
//   },
//   {
//     title: "Database",
//     items: [
//       "MongoDB",
//       "Mongoose",
//       "MySQL",
//       "Prisma",
//       "TypeORM",
//     ],
//   },
//   {
//     title: "Tools & Deployment",
//     items: [
//       "Git",
//       "GitHub",
//       "Postman",
//       "AWS S3",
//       "Cloudinary",
//       "Vercel",
//       "VPS",
//       "Nginx",
//       "PM2",
//       "VS Code",
//     ],
//   },
// ];

// const Skills = () => {
//   return (
//     <section id="skills" className="relative py-24 sm:py-32 bg-gradient-mesh">
//       <div className="container">
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, margin: "-100px" }}
//           transition={{ duration: 0.6 }}
//           className="max-w-3xl mb-16"
//         >
//           <p className="font-mono text-xs uppercase tracking-widest text-primary mb-3">
//             02 — Skills
//           </p>
//          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
//   Technical <span className="text-gradient">Skills</span>
// </h2>
//         <p className="text-lg text-muted-foreground">
//   My technical toolkit includes modern frontend, backend, database and deployment technologies used to build scalable, secure and production-ready web applications.
// </p>
//         </motion.div>

//         <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
//           {groups.map((g, i) => (
//             <motion.div
//               key={g.title}
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.5, delay: i * 0.08 }}
//               className="rounded-2xl p-6 bg-card border border-border/50 shadow-card hover:-translate-y-2 hover:border-primary hover:shadow-2xl transition-all duration-300"
//               // className="rounded-2xl p-6 bg-card border border-border/50 shadow-card hover:shadow-elegant hover:-translate-y-1 transition-smooth"
//             >
//               <h3 className="text-sm font-mono uppercase tracking-wider text-muted-foreground mb-4">
//                 {g.title}
//               </h3>
//               <ul className="flex flex-wrap gap-2">
//                 {g.items.map((item) => (
//                   <li
//                     key={item}
//                     className="px-3 py-2 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20 hover:bg-primary hover:text-white transition-all duration-300 cursor-default"
//                     // className="px-3 py-1.5 rounded-full text-xs font-medium bg-secondary text-secondary-foreground border border-border/50"
//                   >
//                     {item}
//                   </li>
//                 ))}
//               </ul>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Skills;



import { motion, useReducedMotion } from "framer-motion";
import {
  Monitor,
  Server,
  Database,
  Wrench,
  Check,
} from "lucide-react";

const groups = [
  {
    icon: Monitor,
    title: "Frontend Development",
    description: "Modern, responsive and interactive user interfaces.",
    items: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Bootstrap",
      "Redux Toolkit",
      "Framer Motion",
    ],
  },
  {
    icon: Server,
    title: "Backend Development",
    description: "Scalable APIs, authentication and server-side systems.",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT",
      "RBAC",
      "API Integration",
      "Multer",
      "Socket.io",
    ],
  },
  {
    icon: Database,
    title: "Database & ORM",
    description: "Relational and NoSQL database development.",
    items: [
      "MongoDB",
      "Mongoose",
      "MySQL",
      "SQL",
      "Prisma",
      "TypeORM",
      "Query Optimization",
      "Indexing",
    ],
  },
  {
    icon: Wrench,
    title: "Tools & Deployment",
    description: "Development workflow, cloud and production deployment.",
    items: [
      "Git",
      "GitHub",
      "Postman",
      "AWS S3",
      "Cloudinary",
      "Vercel",
      "VPS",
      "Nginx",
      "PM2",
      "VS Code",
    ],
  },
];

const Skills = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="relative overflow-hidden py-10 sm:py-14 lg:py-28"
    >
      {/* =========================================================
          BACKGROUND DECORATION
      ========================================================= */}

      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[15%] top-20 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />

        <div className="absolute bottom-10 right-[10%] h-72 w-72 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="container mx-auto px-4">
        {/* =========================================================
            SECTION HEADER
        ========================================================= */}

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
          className="mb-12 max-w-3xl"
        >
          {/* Label */}

          <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 font-mono text-xs tracking-widest text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />

            02 — SKILLS
          </p>

          {/* Heading */}

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Technical{" "}
            <span className="bg-gradient-to-r from-primary via-primary-glow to-primary bg-clip-text text-transparent">
              Expertise
            </span>
          </h2>

          {/* Description */}

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            A practical technology stack focused on building scalable,
            maintainable, and production-ready web applications.
          </p>
        </motion.div>

        {/* =========================================================
            SKILL CARDS
        ========================================================= */}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {groups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.article
                key={group.title}
                initial={{
                  opacity: 0,
                  y: shouldReduceMotion ? 0 : 25,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  margin: "-80px",
                }}
                transition={{
                  duration: 0.5,
                  delay: shouldReduceMotion ? 0 : index * 0.08,
                }}
                className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card/70 p-5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-elegant sm:p-6"
              >
                {/* Hover glow */}

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="relative">
                  {/* ===================================================
                      ICON + CATEGORY
                  =================================================== */}

                  <div className="mb-5 flex items-start justify-between">
                    <div className="grid h-11 w-11 place-items-center rounded-xl border border-primary/20 bg-primary/10 text-primary transition-all duration-300 group-hover:border-primary/30 group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon
                        className="h-5 w-5"
                        aria-hidden="true"
                      />
                    </div>

                    <span className="font-mono text-[10px] tracking-widest text-muted-foreground/50">
                      0{index + 1}
                    </span>
                  </div>

                  {/* ===================================================
                      TITLE
                  =================================================== */}

                  <h3 className="text-base font-semibold tracking-tight text-foreground">
                    {group.title}
                  </h3>

                  {/* ===================================================
                      DESCRIPTION
                  =================================================== */}

                  <p className="mt-2 min-h-[40px] text-xs leading-relaxed text-muted-foreground">
                    {group.description}
                  </p>

                  {/* Divider */}

                  <div className="my-5 h-px bg-border/60" />

                  {/* ===================================================
                      TECHNOLOGIES
                  =================================================== */}

                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-border/60 bg-background/50 px-2.5 py-1.5 text-[11px] font-medium text-muted-foreground transition-all duration-200 hover:border-primary/30 hover:bg-primary/5 hover:text-primary"
                      >
                        <Check
                          className="h-3 w-3 text-primary"
                          aria-hidden="true"
                        />

                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* =========================================================
            BOTTOM STACK SUMMARY
        ========================================================= */}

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
            delay: shouldReduceMotion ? 0 : 0.25,
          }}
          className="mt-8 rounded-2xl border border-border/50 bg-card/40 p-5 backdrop-blur-sm sm:p-6"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            {/* Left */}

            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
                Primary Stack
              </p>

              <p className="mt-1 text-sm text-muted-foreground">
                MERN Stack + Next.js + TypeScript + SQL
              </p>
            </div>

            {/* Stack indicators */}

            <div className="flex flex-wrap gap-2">
              {[
                "React",
                "Next.js",
                "Node.js",
                "MongoDB",
                "MySQL",
                "TypeScript",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-primary/15 bg-primary/5 px-3 py-1 text-xs font-medium text-primary"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
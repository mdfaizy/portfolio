// // import { motion } from "framer-motion";
// // import {
// //   Monitor,
// //   Server,
// //   Database,
// //   Wrench,
// // } from "lucide-react";
// // const groups = [
// //   {
// //     icon: Monitor,
// //     title: "Frontend",
// //     items: [
// //       "React.js",
// //       "Next.js",
// //       "TypeScript",
// //       "JavaScript",
// //       "HTML5",
// //       "CSS3",
// //       "Tailwind CSS",
// //       "Bootstrap",
// //       "Redux Toolkit",
// //       "Framer Motion",
// //     ],
// //   },
// //   {
// //     title: "Backend",
// //     items: [
// //       "Node.js",
// //       "Express.js",
// //       "REST APIs",
// //       "JWT Authentication",
// //       "Role-Based Access Control",
// //       "API Integration",
// //       "Multer",
// //     ],
// //   },
// //   {
// //     title: "Database",
// //     items: [
// //       "MongoDB",
// //       "Mongoose",
// //       "MySQL",
// //       "Prisma",
// //       "TypeORM",
// //     ],
// //   },
// //   {
// //     title: "Tools & Deployment",
// //     items: [
// //       "Git",
// //       "GitHub",
// //       "Postman",
// //       "AWS S3",
// //       "Cloudinary",
// //       "Vercel",
// //       "VPS",
// //       "Nginx",
// //       "PM2",
// //       "VS Code",
// //     ],
// //   },
// // ];

// // const Skills = () => {
// //   return (
// //     <section id="skills" className="relative py-24 sm:py-32 bg-gradient-mesh">
// //       <div className="container">
// //         <motion.div
// //           initial={{ opacity: 0, y: 30 }}
// //           whileInView={{ opacity: 1, y: 0 }}
// //           viewport={{ once: true, margin: "-100px" }}
// //           transition={{ duration: 0.6 }}
// //           className="max-w-3xl mb-16"
// //         >
// //           <p className="font-mono text-xs uppercase tracking-widest text-primary mb-3">
// //             02 — Skills
// //           </p>
// //          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
// //   Technical <span className="text-gradient">Skills</span>
// // </h2>
// //         <p className="text-lg text-muted-foreground">
// //   My technical toolkit includes modern frontend, backend, database and deployment technologies used to build scalable, secure and production-ready web applications.
// // </p>
// //         </motion.div>

// //         <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
// //           {groups.map((g, i) => (
// //             <motion.div
// //               key={g.title}
// //               initial={{ opacity: 0, y: 20 }}
// //               whileInView={{ opacity: 1, y: 0 }}
// //               viewport={{ once: true }}
// //               transition={{ duration: 0.5, delay: i * 0.08 }}
// //               className="rounded-2xl p-6 bg-card border border-border/50 shadow-card hover:-translate-y-2 hover:border-primary hover:shadow-2xl transition-all duration-300"
// //               // className="rounded-2xl p-6 bg-card border border-border/50 shadow-card hover:shadow-elegant hover:-translate-y-1 transition-smooth"
// //             >
// //               <h3 className="text-sm font-mono uppercase tracking-wider text-muted-foreground mb-4">
// //                 {g.title}
// //               </h3>
// //               <ul className="flex flex-wrap gap-2">
// //                 {g.items.map((item) => (
// //                   <li
// //                     key={item}
// //                     className="px-3 py-2 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20 hover:bg-primary hover:text-white transition-all duration-300 cursor-default"
// //                     // className="px-3 py-1.5 rounded-full text-xs font-medium bg-secondary text-secondary-foreground border border-border/50"
// //                   >
// //                     {item}
// //                   </li>
// //                 ))}
// //               </ul>
// //             </motion.div>
// //           ))}
// //         </div>
// //       </div>
// //     </section>
// //   );
// // };

// // export default Skills;



// import { motion, useReducedMotion } from "framer-motion";
// import {
//   Monitor,
//   Server,
//   Database,
//   Wrench,
//   Check,
// } from "lucide-react";

// const groups = [
//   {
//     icon: Monitor,
//     title: "Frontend Development",
//     description: "Modern, responsive and interactive user interfaces.",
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
//     icon: Server,
//     title: "Backend Development",
//     description: "Scalable APIs, authentication and server-side systems.",
//     items: [
//       "Node.js",
//       "Express.js",
//       "REST APIs",
//       "JWT",
//       "RBAC",
//       "API Integration",
//       "Multer",
//       "Socket.io",
//     ],
//   },
//   {
//     icon: Database,
//     title: "Database & ORM",
//     description: "Relational and NoSQL database development.",
//     items: [
//       "MongoDB",
//       "Mongoose",
//       "MySQL",
//       "SQL",
//       "Prisma",
//       "TypeORM",
//       "Query Optimization",
//       "Indexing",
//     ],
//   },
//   {
//     icon: Wrench,
//     title: "Tools & Deployment",
//     description: "Development workflow, cloud and production deployment.",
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
//   const shouldReduceMotion = useReducedMotion();

//   return (
//     <section
//       id="skills"
//       className="relative overflow-hidden py-10 sm:py-14 lg:py-28"
//     >
//       {/* =========================================================
//           BACKGROUND DECORATION
//       ========================================================= */}

//       <div className="pointer-events-none absolute inset-0 -z-10">
//         <div className="absolute left-[15%] top-20 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />

//         <div className="absolute bottom-10 right-[10%] h-72 w-72 rounded-full bg-primary/5 blur-3xl" />
//       </div>

//       <div className="container mx-auto px-4">
//         {/* =========================================================
//             SECTION HEADER
//         ========================================================= */}

//         <motion.div
//           initial={{
//             opacity: 0,
//             y: shouldReduceMotion ? 0 : 30,
//           }}
//           whileInView={{
//             opacity: 1,
//             y: 0,
//           }}
//           viewport={{
//             once: true,
//             margin: "-100px",
//           }}
//           transition={{
//             duration: 0.6,
//           }}
//           className="mb-12 max-w-3xl"
//         >
//           {/* Label */}

//           <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 font-mono text-xs tracking-widest text-primary">
//             <span className="h-1.5 w-1.5 rounded-full bg-primary" />

//             02 — SKILLS
//           </p>

//           {/* Heading */}

//           <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
//             Technical{" "}
//             <span className="bg-gradient-to-r from-primary via-primary-glow to-primary bg-clip-text text-transparent">
//               Expertise
//             </span>
//           </h2>

//           {/* Description */}

//           <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
//             A practical technology stack focused on building scalable,
//             maintainable, and production-ready web applications.
//           </p>
//         </motion.div>

//         {/* =========================================================
//             SKILL CARDS
//         ========================================================= */}

//         <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
//           {groups.map((group, index) => {
//             const Icon = group.icon;

//             return (
//               <motion.article
//                 key={group.title}
//                 initial={{
//                   opacity: 0,
//                   y: shouldReduceMotion ? 0 : 25,
//                 }}
//                 whileInView={{
//                   opacity: 1,
//                   y: 0,
//                 }}
//                 viewport={{
//                   once: true,
//                   margin: "-80px",
//                 }}
//                 transition={{
//                   duration: 0.5,
//                   delay: shouldReduceMotion ? 0 : index * 0.08,
//                 }}
//                 className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card/70 p-5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-elegant sm:p-6"
//               >
//                 {/* Hover glow */}

//                 <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

//                 <div className="relative">
//                   {/* ===================================================
//                       ICON + CATEGORY
//                   =================================================== */}

//                   <div className="mb-5 flex items-start justify-between">
//                     <div className="grid h-11 w-11 place-items-center rounded-xl border border-primary/20 bg-primary/10 text-primary transition-all duration-300 group-hover:border-primary/30 group-hover:bg-primary group-hover:text-primary-foreground">
//                       <Icon
//                         className="h-5 w-5"
//                         aria-hidden="true"
//                       />
//                     </div>

//                     <span className="font-mono text-[10px] tracking-widest text-muted-foreground/50">
//                       0{index + 1}
//                     </span>
//                   </div>

//                   {/* ===================================================
//                       TITLE
//                   =================================================== */}

//                   <h3 className="text-base font-semibold tracking-tight text-foreground">
//                     {group.title}
//                   </h3>

//                   {/* ===================================================
//                       DESCRIPTION
//                   =================================================== */}

//                   <p className="mt-2 min-h-[40px] text-xs leading-relaxed text-muted-foreground">
//                     {group.description}
//                   </p>

//                   {/* Divider */}

//                   <div className="my-5 h-px bg-border/60" />

//                   {/* ===================================================
//                       TECHNOLOGIES
//                   =================================================== */}

//                   <div className="flex flex-wrap gap-2">
//                     {group.items.map((item) => (
//                       <span
//                         key={item}
//                         className="inline-flex items-center gap-1.5 rounded-lg border border-border/60 bg-background/50 px-2.5 py-1.5 text-[11px] font-medium text-muted-foreground transition-all duration-200 hover:border-primary/30 hover:bg-primary/5 hover:text-primary"
//                       >
//                         <Check
//                           className="h-3 w-3 text-primary"
//                           aria-hidden="true"
//                         />

//                         {item}
//                       </span>
//                     ))}
//                   </div>
//                 </div>
//               </motion.article>
//             );
//           })}
//         </div>

//         {/* =========================================================
//             BOTTOM STACK SUMMARY
//         ========================================================= */}

//         <motion.div
//           initial={{
//             opacity: 0,
//             y: shouldReduceMotion ? 0 : 20,
//           }}
//           whileInView={{
//             opacity: 1,
//             y: 0,
//           }}
//           viewport={{
//             once: true,
//           }}
//           transition={{
//             duration: 0.5,
//             delay: shouldReduceMotion ? 0 : 0.25,
//           }}
//           className="mt-8 rounded-2xl border border-border/50 bg-card/40 p-5 backdrop-blur-sm sm:p-6"
//         >
//           <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//             {/* Left */}

//             <div>
//               <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
//                 Primary Stack
//               </p>

//               <p className="mt-1 text-sm text-muted-foreground">
//                 MERN Stack + Next.js + TypeScript + SQL
//               </p>
//             </div>

//             {/* Stack indicators */}

//             <div className="flex flex-wrap gap-2">
//               {[
//                 "React",
//                 "Next.js",
//                 "Node.js",
//                 "MongoDB",
//                 "MySQL",
//                 "TypeScript",
//               ].map((item) => (
//                 <span
//                   key={item}
//                   className="rounded-full border border-primary/15 bg-primary/5 px-3 py-1 text-xs font-medium text-primary"
//                 >
//                   {item}
//                 </span>
//               ))}
//             </div>
//           </div>
//         </motion.div>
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
  Sparkles,
  Code2,
  Layers,
  Zap,
  ArrowUpRight,
} from "lucide-react";
import { useState } from "react";

const groups = [
  {
    icon: Monitor,
    title: "Frontend Development",
    description: "Modern, responsive and interactive user interfaces.",
    color: "#61DAFB",
    gradient: "from-blue-500/20 to-cyan-500/20",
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
    color: "#339933",
    gradient: "from-green-500/20 to-emerald-500/20",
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
    color: "#47A248",
    gradient: "from-emerald-500/20 to-teal-500/20",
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
    color: "#FF9900",
    gradient: "from-orange-500/20 to-amber-500/20",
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

// Skill proficiency levels for visual indicators
const skillLevels = {
  "React.js": 90,
  "Next.js": 85,
  "TypeScript": 85,
  "Node.js": 80,
  "MongoDB": 78,
  "MySQL": 75,
};

const Skills = () => {
  const shouldReduceMotion = useReducedMotion();
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <section
      id="skills"
      className="relative overflow-hidden py-16 sm:py-20 lg:py-28"
    >
      {/* =========================================================
          BACKGROUND DECORATION
      ========================================================= */}

      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[15%] top-20 h-96 w-96 rounded-full bg-primary/5 blur-3xl animate-float" />
        <div className="absolute bottom-10 right-[10%] h-96 w-96 rounded-full bg-primary-glow/5 blur-3xl animate-float" style={{ animationDelay: "2s" }} />
        <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/3 blur-3xl" />
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(hsl(var(--border)/0.3)_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_80%)]" />
      </div>

      <div className="container mx-auto px-4">
        {/* =========================================================
            SECTION HEADER
        ========================================================= */}

        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-14 max-w-3xl"
        >
          {/* Label */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            <span className="font-mono text-[10px] font-medium tracking-widest text-primary">
              02 — SKILLS & EXPERTISE
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
          >
            Technical{" "}
            <span className="relative inline-block bg-gradient-to-r from-primary via-primary-glow to-primary bg-clip-text text-transparent">
              Expertise
              <span 
                className="absolute -bottom-2 left-0 h-1 w-full bg-gradient-to-r from-primary/40 via-primary to-primary/40 blur-sm" 
                aria-hidden="true"
              />
            </span>
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            A comprehensive technology stack focused on building scalable,
            maintainable, and production-ready web applications with modern best practices.
          </motion.p>
        </motion.div>

        {/* =========================================================
            SKILL CARDS
        ========================================================= */}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {groups.map((group, index) => {
            const Icon = group.icon;
            const isHovered = hoveredCard === index;

            return (
              <motion.article
                key={group.title}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: 0.5,
                  delay: shouldReduceMotion ? 0 : index * 0.08,
                }}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
                className="group relative overflow-hidden rounded-2xl border border-border/50 bg-card/50 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/5"
              >
                {/* Animated gradient background */}
                <div 
                  className={`absolute inset-0 bg-gradient-to-br ${group.gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
                />
                
                {/* Glow effect */}
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/10 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="relative">
                  {/* ===================================================
                      ICON + CATEGORY
                  =================================================== */}

                  <div className="mb-5 flex items-start justify-between">
                    <motion.div 
                      className="grid h-12 w-12 place-items-center rounded-xl transition-all duration-300 group-hover:scale-110"
                      style={{ 
                        backgroundColor: `${group.color}15`,
                        borderColor: `${group.color}30`,
                      }}
                    >
                      <Icon 
                        className="h-6 w-6 transition-colors duration-300"
                        style={{ color: group.color }}
                      />
                    </motion.div>

                    <span className="font-mono text-[10px] font-semibold tracking-widest text-muted-foreground/30">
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

                  {/* Divider with animation */}
                  <div className="relative my-5 h-px bg-border/60 overflow-hidden">
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-primary to-transparent"
                      initial={{ x: "-100%" }}
                      whileInView={{ x: "100%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, delay: index * 0.1 }}
                    />
                  </div>

                  {/* ===================================================
                      TECHNOLOGIES
                  =================================================== */}

                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => {
                      const level = skillLevels[item as keyof typeof skillLevels];
                      return (
                        <motion.span
                          key={item}
                          whileHover={{ scale: 1.05 }}
                          className="group/item relative inline-flex items-center gap-1.5 rounded-lg border border-border/50 bg-background/50 px-2.5 py-1.5 text-[11px] font-medium text-muted-foreground transition-all duration-200 hover:border-primary/30 hover:bg-primary/5 hover:text-primary"
                        >
                          <Check
                            className="h-3 w-3 text-primary/70"
                            aria-hidden="true"
                          />
                          {item}
                          
                          {/* Tooltip for proficiency */}
                          {level && (
                            <span className="absolute -top-8 left-1/2 -translate-x-1/2 rounded-md bg-background/90 px-2 py-0.5 text-[8px] font-medium text-muted-foreground opacity-0 transition-opacity group-hover/item:opacity-100 backdrop-blur-sm border border-border/50 whitespace-nowrap">
                              {level}% Proficiency
                            </span>
                          )}
                        </motion.span>
                      );
                    })}
                  </div>

                  {/* ===================================================
                      ITEM COUNT BADGE
                  =================================================== */}

                  <div className="mt-4 flex items-center gap-2">
                    <span className="text-[10px] text-muted-foreground/50">
                      {group.items.length} technologies
                    </span>
                    <span className="h-1 w-1 rounded-full bg-border/50" />
                    <span className="flex items-center gap-1 text-[10px] text-primary/50">
                      <Sparkles className="h-2.5 w-2.5" />
                      {group.items.length > 8 ? "Advanced" : "Proficient"}
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* =========================================================
            BOTTOM STACK SUMMARY - Enhanced
        ========================================================= */}

        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : 0.25 }}
          className="mt-10 rounded-2xl border border-border/50 bg-card/40 p-6 backdrop-blur-sm transition-all hover:border-primary/20 hover:shadow-elegant"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            {/* Left */}
            <div>
              <div className="flex items-center gap-2">
                <div className="rounded-lg bg-primary/10 p-1.5">
                  <Layers className="h-4 w-4 text-primary" />
                </div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
                  Primary Stack
                </p>
              </div>
              <p className="mt-1 text-sm font-medium text-foreground">
                MERN Stack + Next.js + TypeScript + SQL
              </p>
              <p className="text-xs text-muted-foreground">
                Full-stack development with modern JavaScript ecosystem
              </p>
            </div>

            {/* Stack indicators with animations */}
            <div className="flex flex-wrap items-center gap-2">
              {[
                { name: "React", color: "#61DAFB" },
                { name: "Next.js", color: "#000000" },
                { name: "Node.js", color: "#339933" },
                { name: "MongoDB", color: "#47A248" },
                { name: "MySQL", color: "#4479A1" },
                { name: "TypeScript", color: "#3178C6" },
              ].map((item) => (
                <motion.span
                  key={item.name}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="group relative rounded-full border border-primary/15 bg-primary/5 px-3 py-1 text-xs font-medium text-primary transition-all hover:border-primary/30 hover:bg-primary/10"
                >
                  <span className="flex items-center gap-1.5">
                    <span 
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    {item.name}
                  </span>
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* =========================================================
            ADDITIONAL SKILLS METRICS
        ========================================================= */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4"
        >
          {[
            { label: "Frontend", value: "React/Next", icon: Code2 },
            { label: "Backend", value: "Node/Express", icon: Server },
            { label: "Database", value: "Mongo/MySQL", icon: Database },
            { label: "Tools", value: "Git/AWS/Docker", icon: Wrench },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex flex-col items-center rounded-xl border border-border/50 bg-card/30 p-3 backdrop-blur-sm transition-all hover:border-primary/20"
              >
                <Icon className="h-4 w-4 text-primary/60" />
                <span className="mt-1 text-[10px] font-medium text-foreground">{item.label}</span>
                <span className="text-[9px] text-muted-foreground">{item.value}</span>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
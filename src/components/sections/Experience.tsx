// import { motion } from "framer-motion";
// import { 
//   Briefcase, 
//   Calendar, 
//   Building2, 
//   Award,
//   Star,
//   TrendingUp,
//   CheckCircle2,
//   Users,
//   Zap,
//   Clock,
//   Shield,
//   Rocket,
//   Sparkles
// } from "lucide-react";
// import { Badge } from "@/components/ui/badge";

// const experiences = [
//   {
//     role: "Full Stack MERN Developer",
//     company: "Magarita Tech",
//     period: "Nov 2024 – Present",
//     type: "Full-time",
//     location: "Remote",
//     achievements: [
//       {
//         text: "Developed and maintained 3+ production-ready E-Commerce platforms using React.js, Next.js, TypeScript, Node.js, Express.js, MongoDB and MySQL, serving live customer traffic.",
//         impact: "100K+ Daily Users"
//       },
//       {
//         text: "Built a comprehensive School ERP SaaS platform with 6+ modules (student management, admissions, attendance, fees, examinations, role-based access control), reducing manual admin workflows for schools by an estimated 40%.",
//         impact: "40% Efficiency Gain"
//       },
//       {
//         text: "Developed responsive Corporate Websites and Service Booking Platforms, improving mobile Lighthouse performance scores to 90+ through image optimization and lazy loading.",
//         impact: "90+ Lighthouse Score"
//       },
//       {
//         text: "Integrated REST APIs, JWT Authentication, AWS S3 image uploads and payment workflows across 4+ client applications with zero reported security incidents.",
//         impact: "100% Security Rate"
//       },
//       {
//         text: "Implemented full product management, cart, wishlist, order management and admin dashboards, cutting average admin order-processing time from manual tracking to a single dashboard view.",
//         impact: "70% Faster Processing"
//       },
//       {
//         text: "Optimized reusable components and API response times by ~30% through query refactoring and pagination, while collaborating with a 4-person cross-functional team using Git.",
//         impact: "30% Performance Boost"
//       },
//     ],
//     skills: ["React.js", "Next.js", "TypeScript", "Node.js", "Express.js", "MongoDB", "MySQL", "AWS S3"],
//     icon: Rocket,
//     gradient: "from-blue-600 to-cyan-400"
//   },
//   {
//     role: "Full Stack Developer Intern",
//     company: "SS Infotech",
//     period: "Mar 2024 – Sep 2024",
//     type: "Internship",
//     location: "Remote",
//     achievements: [
//       {
//         text: "Developed 5+ responsive web applications using React.js, Next.js, TypeScript and Tailwind CSS from wireframe to deployment.",
//         impact: "5+ Production Apps"
//       },
//       {
//         text: "Integrated REST APIs and worked with MongoDB and MySQL databases across 2 production projects.",
//         impact: "2 Live Projects"
//       },
//       {
//         text: "Created a reusable component library that cut new-page build time by roughly 25% across the team.",
//         impact: "25% Faster Builds"
//       },
//       {
//         text: "Collaborated with senior developers in code reviews, shipping 10+ merged PRs to production.",
//         impact: "10+ PRs Merged"
//       },
//     ],
//     skills: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "MongoDB", "MySQL"],
//     icon: TrendingUp,
//     gradient: "from-purple-600 to-pink-400"
//   },
// ];

// const Experience = () => {
//   return (
//     <section id="experience" className="relative py-28 sm:py-36 overflow-hidden">
//       {/* Background decorations */}
//       <div className="absolute inset-0 -z-10">
//         <div className="absolute top-0 left-0 w-1/3 h-full bg-gradient-to-r from-primary/5 to-transparent" />
//         <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-gradient-to-l from-primary-glow/5 to-transparent" />
//         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl" />
//       </div>

//       <div className="container">
//         {/* Header */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, margin: "-100px" }}
//           transition={{ duration: 0.6 }}
//           className="max-w-4xl mx-auto text-center mb-16"
//         >
//           <div className="inline-flex items-center gap-2 font-mono text-xs tracking-widest text-primary mb-4 bg-primary/10 px-4 py-1.5 rounded-full">
//             <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
//             03 — Experience
//           </div>
//           <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
//             Professional <span className="text-gradient bg-gradient-to-r from-primary via-primary-glow to-primary bg-clip-text text-transparent">Journey</span>
//           </h2>
//           <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
//             1.8+ years of professional experience building scalable, production-ready
//             full-stack applications for real-world business solutions
//           </p>
//         </motion.div>

//         {/* Experience Cards */}
//         <div className="max-w-5xl mx-auto space-y-12">
//           {experiences.map((exp, index) => (
//             <motion.div
//               key={exp.company}
//               initial={{ opacity: 0, y: 40 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true, margin: "-50px" }}
//               transition={{ duration: 0.6, delay: index * 0.15 }}
//               className="group relative"
//             >
//               {/* Timeline connector */}
//               {index < experiences.length - 1 && (
//                 <div className="absolute left-8 top-24 bottom-0 w-0.5 bg-gradient-to-b from-primary/40 via-border to-transparent group-hover:from-primary/60 transition-colors duration-500" />
//               )}

//               {/* Main Card */}
//               <div className="relative pl-20">
//                 {/* Timeline Icon */}
//                 <div className="absolute left-0 top-0">
//                   <div className="relative">
//                     <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary-glow rounded-full blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-500" />
//                     <div className="relative h-16 w-16 rounded-2xl bg-gradient-to-br from-primary to-primary-glow p-[2px] shadow-elegant group-hover:scale-105 transition-transform duration-300">
//                       <div className="h-full w-full rounded-2xl bg-background flex items-center justify-center">
//                         <exp.icon className="h-7 w-7 text-primary" strokeWidth={1.8} />
//                       </div>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Content */}
//                 <div className="relative rounded-3xl bg-card border border-border/50 hover:border-primary/30 hover:shadow-2xl transition-all duration-500 overflow-hidden group-hover:-translate-y-1">
//                   {/* Gradient overlay */}
//                   <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
//                   {/* Header */}
//                   <div className="relative p-6 sm:p-8">
//                     <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
//                       <div className="space-y-1.5">
//                         <div className="flex items-center gap-3 flex-wrap">
//                           <h3 className="text-xl sm:text-2xl font-bold text-foreground">
//                             {exp.role}
//                           </h3>
//                           <Badge variant="secondary" className="bg-primary/10 text-primary border-0">
//                             {exp.type}
//                           </Badge>
//                         </div>
//                         <div className="flex items-center gap-4 text-sm text-muted-foreground flex-wrap">
//                           <span className="flex items-center gap-1.5">
//                             <Building2 className="h-3.5 w-3.5" />
//                             {exp.company}
//                           </span>
//                           <span className="flex items-center gap-1.5">
//                             <Calendar className="h-3.5 w-3.5" />
//                             {exp.period}
//                           </span>
//                           <span className="flex items-center gap-1.5">
//                             <Briefcase className="h-3.5 w-3.5" />
//                             {exp.location}
//                           </span>
//                         </div>
//                       </div>
                      
//                       {/* Impact badge */}
//                       <div className="flex-shrink-0">
//                         <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-primary/10 to-primary-glow/10 border border-primary/20">
//                           <Sparkles className="h-3.5 w-3.5 text-primary" />
//                           <span className="text-xs font-semibold text-primary">
//                             {exp.achievements.length} Achievements
//                           </span>
//                         </div>
//                       </div>
//                     </div>

//                     {/* Achievements Grid */}
//                     <div className="space-y-4 mb-6">
//                       {exp.achievements.map((achievement, idx) => (
//                         <motion.div
//                           key={idx}
//                           initial={{ opacity: 0, x: -10 }}
//                           whileInView={{ opacity: 1, x: 0 }}
//                           viewport={{ once: true }}
//                           transition={{ duration: 0.3, delay: idx * 0.05 }}
//                           className="group/achiev relative pl-8"
//                         >
//                           <div className="absolute left-0 top-1">
//                             <div className="h-5 w-5 rounded-full bg-gradient-to-br from-primary/20 to-primary-glow/20 flex items-center justify-center group-hover/achiev:scale-110 transition-transform duration-300">
//                               <CheckCircle2 className="h-3 w-3 text-primary" />
//                             </div>
//                           </div>
//                           <div className="flex flex-wrap items-start justify-between gap-2">
//                             <span className="text-sm text-muted-foreground leading-relaxed flex-1">
//                               {achievement.text}
//                             </span>
//                             <Badge 
//                               variant="outline" 
//                               className="flex-shrink-0 border-primary/20 text-primary text-[10px] font-semibold"
//                             >
//                               {achievement.impact}
//                             </Badge>
//                           </div>
//                         </motion.div>
//                       ))}
//                     </div>

//                     {/* Skills Tags */}
//                     <div className="flex flex-wrap gap-2 pt-4 border-t border-border/50">
//                       {exp.skills.map((skill) => (
//                         <span
//                           key={skill}
//                           className="px-3 py-1 text-xs font-medium rounded-full bg-gradient-to-r from-primary/10 to-primary-glow/10 text-primary border border-primary/10 hover:border-primary/30 transition-colors duration-300"
//                         >
//                           {skill}
//                         </span>
//                       ))}
//                     </div>
//                   </div>

//                   {/* Decorative corner accent */}
//                   <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-primary/10 to-transparent rounded-bl-3xl pointer-events-none" />
//                 </div>
//               </div>
//             </motion.div>
//           ))}
//         </div>

//         {/* Bottom CTA */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.6, delay: 0.4 }}
//           className="text-center mt-16"
//         >
//           <div className="inline-flex items-center gap-6 px-8 py-4 rounded-full glass border border-border/50">
//             <div className="flex items-center gap-2">
//               <Award className="h-4 w-4 text-primary" />
//               <span className="text-sm font-medium">3+ Companies</span>
//             </div>
//             <div className="w-px h-6 bg-border" />
//             <div className="flex items-center gap-2">
//               <Users className="h-4 w-4 text-primary" />
//               <span className="text-sm font-medium">10+ Projects</span>
//             </div>
//             <div className="w-px h-6 bg-border" />
//             <div className="flex items-center gap-2">
//               <Clock className="h-4 w-4 text-primary" />
//               <span className="text-sm font-medium">1.8+ Years</span>
//             </div>
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default Experience;


import { motion, useReducedMotion } from "framer-motion";
import {
  Briefcase,
  Calendar,
  Building2,
  CheckCircle2,
  MapPin,
  Rocket,
  Code2,
  Database,
  Server,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

const experiences = [
  {
    role: "Full Stack MERN Developer",
    company: "Magarita Tech",
    period: "Nov 2024 – Present",
    type: "Full-time",
    location: "New Delhi, India",
    achievements: [
      "Developed and maintained production-ready E-Commerce and SaaS applications using React.js, Next.js, TypeScript, Node.js, Express.js, MongoDB, and MySQL.",

      "Built and maintained School ERP modules covering student management, admissions, attendance, fees, examinations, and role-based access control.",

      "Developed responsive corporate websites and business applications with a strong focus on performance, accessibility, and responsive user experience.",

      "Designed and integrated REST APIs with JWT authentication, role-based authorization, AWS S3 file uploads, and third-party payment integrations.",

      "Implemented product management, cart, wishlist, order management, and admin dashboard features for E-Commerce applications.",

      "Optimized frontend and backend performance through reusable components, API optimization, pagination, database query improvements, and efficient data-access patterns.",

      "Collaborated with cross-functional teams using Git-based workflows, code reviews, debugging, and production deployment practices.",
    ],

    skills: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "MySQL",
      "Prisma",
      "AWS S3",
      "Socket.io",
    ],

    icon: Rocket,
  },

  {
    role: "Full Stack Developer Intern",
    company: "SS Infotech",
    period: "Mar 2024 – Sep 2024",
    type: "Internship",
    location: "Remote",

    achievements: [
      "Developed responsive web applications using React.js, Next.js, TypeScript, and Tailwind CSS from frontend implementation through deployment.",

      "Integrated REST APIs and worked with MongoDB and MySQL for database-driven application features.",

      "Created reusable React components and common UI patterns to improve development consistency and maintainability.",

      "Implemented authentication, API integration, form handling, validation, and responsive layouts across application modules.",

      "Collaborated with senior developers on debugging, code reviews, Git workflows, and production releases.",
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

    icon: Code2,
  },
];

const Experience = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="experience"
      className="relative overflow-hidden py-20 sm:py-24 lg:py-28"
    >
      {/* =========================================================
          BACKGROUND
      ========================================================= */}

      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-0 top-0 h-1/2 w-1/3 bg-gradient-to-r from-primary/5 to-transparent" />

        <div className="absolute bottom-0 right-0 h-1/2 w-1/3 bg-gradient-to-l from-primary-glow/5 to-transparent" />

        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="container mx-auto px-4">
        {/* =========================================================
            SECTION HEADER
        ========================================================= */}

        <motion.div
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
            margin: "-100px",
          }}
          transition={{
            duration: 0.6,
          }}
          className="mx-auto mb-12 max-w-3xl text-center sm:mb-16"
        >
          <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 font-mono text-xs tracking-widest text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />

            03 — EXPERIENCE
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Professional{" "}
            <span className="bg-gradient-to-r from-primary via-primary-glow to-primary bg-clip-text text-transparent">
              Journey
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            2+ years of professional experience building full-stack web
            applications, SaaS platforms, E-Commerce systems, and
            business-focused digital products.
          </p>
        </motion.div>

        {/* =========================================================
            EXPERIENCE TIMELINE
        ========================================================= */}

        <div className="mx-auto max-w-5xl">
          {experiences.map((experience, index) => {
            const Icon = experience.icon;

            const isLast = index === experiences.length - 1;

            return (
              <motion.article
                key={`${experience.company}-${experience.role}`}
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
                  margin: "-80px",
                }}
                transition={{
                  duration: 0.55,
                  delay: shouldReduceMotion ? 0 : index * 0.12,
                }}
                className="relative"
              >
                {/* ===================================================
                    TIMELINE LINE
                =================================================== */}

                {!isLast && (
                  <div className="absolute bottom-0 left-5 top-12 hidden w-px bg-gradient-to-b from-primary/40 via-border to-transparent md:block" />
                )}

                <div className="grid gap-6 md:grid-cols-[64px_1fr]">
                  {/* =================================================
                      TIMELINE ICON
                  ================================================= */}

                  <div className="relative hidden md:block">
                    <div className="sticky top-24">
                      <div className="relative grid h-11 w-11 place-items-center rounded-xl border border-primary/20 bg-card text-primary shadow-sm">
                        <Icon
                          className="h-5 w-5"
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </div>

                  {/* =================================================
                      EXPERIENCE CARD
                  ================================================= */}

                  <div
                    className={`relative ${
                      isLast ? "" : "mb-8 sm:mb-10"
                    }`}
                  >
                    <div className="group overflow-hidden rounded-2xl border border-border/60 bg-card/70 backdrop-blur-sm transition-all duration-300 hover:border-primary/30 hover:shadow-elegant">
                      {/* Hover gradient */}

                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                      <div className="relative p-5 sm:p-7">
                        {/* =================================================
                            HEADER
                        ================================================= */}

                        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                                {experience.role}
                              </h3>

                              <Badge
                                variant="secondary"
                                className="border border-primary/10 bg-primary/10 text-primary"
                              >
                                {experience.type}
                              </Badge>
                            </div>

                            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground sm:text-sm">
                              {/* Company */}

                              <span className="flex items-center gap-1.5">
                                <Building2
                                  className="h-3.5 w-3.5 text-primary"
                                  aria-hidden="true"
                                />

                                {experience.company}
                              </span>

                              {/* Period */}

                              <span className="flex items-center gap-1.5">
                                <Calendar
                                  className="h-3.5 w-3.5 text-primary"
                                  aria-hidden="true"
                                />

                                {experience.period}
                              </span>

                              {/* Location */}

                              <span className="flex items-center gap-1.5">
                                <MapPin
                                  className="h-3.5 w-3.5 text-primary"
                                  aria-hidden="true"
                                />

                                {experience.location}
                              </span>
                            </div>
                          </div>

                          {/* Role number */}

                          <span className="hidden font-mono text-xs tracking-widest text-muted-foreground/40 sm:block">
                            0{index + 1}
                          </span>
                        </div>

                        {/* =================================================
                            DIVIDER
                        ================================================= */}

                        <div className="my-6 h-px bg-border/60" />

                        {/* =================================================
                            ACHIEVEMENTS
                        ================================================= */}

                        <div className="space-y-4">
                          {experience.achievements.map(
                            (achievement, achievementIndex) => (
                              <motion.div
                                key={achievementIndex}
                                initial={{
                                  opacity: 0,
                                  x: shouldReduceMotion ? 0 : -10,
                                }}
                                whileInView={{
                                  opacity: 1,
                                  x: 0,
                                }}
                                viewport={{
                                  once: true,
                                }}
                                transition={{
                                  duration: 0.35,
                                  delay: shouldReduceMotion
                                    ? 0
                                    : achievementIndex * 0.04,
                                }}
                                className="flex items-start gap-3"
                              >
                                <div className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary/10">
                                  <CheckCircle2
                                    className="h-3.5 w-3.5 text-primary"
                                    aria-hidden="true"
                                  />
                                </div>

                                <p className="text-sm leading-6 text-muted-foreground">
                                  {achievement}
                                </p>
                              </motion.div>
                            ),
                          )}
                        </div>

                        {/* =================================================
                            TECHNOLOGIES
                        ================================================= */}

                        <div className="mt-6 border-t border-border/60 pt-5">
                          <div className="mb-3 flex items-center gap-2">
                            <Server
                              className="h-3.5 w-3.5 text-primary"
                              aria-hidden="true"
                            />

                            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                              Technologies
                            </span>
                          </div>

                          <div className="flex flex-wrap gap-2">
                            {experience.skills.map((skill) => (
                              <span
                                key={skill}
                                className="rounded-lg border border-border/60 bg-background/50 px-2.5 py-1.5 text-[11px] font-medium text-muted-foreground transition-colors duration-200 hover:border-primary/30 hover:bg-primary/5 hover:text-primary"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* =========================================================
            EXPERIENCE SUMMARY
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
            delay: shouldReduceMotion ? 0 : 0.2,
          }}
          className="mt-10"
        >
          <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-border/60 bg-card/50 sm:grid-cols-3">
            {/* Experience */}

            <div className="flex items-center gap-3 p-5 sm:justify-center sm:border-r sm:border-border/60">
              <Briefcase className="h-5 w-5 text-primary" />

              <div>
                <p className="text-sm font-semibold">2+ Years</p>

                <p className="text-xs text-muted-foreground">
                  Professional Experience
                </p>
              </div>
            </div>

            {/* Domains */}

            <div className="flex items-center gap-3 border-border/60 p-5 sm:justify-center sm:border-r">
              <Database className="h-5 w-5 text-primary" />

              <div>
                <p className="text-sm font-semibold">
                  SaaS & E-Commerce
                </p>

                <p className="text-xs text-muted-foreground">
                  Primary Domains
                </p>
              </div>
            </div>

            {/* Stack */}

            <div className="flex items-center gap-3 p-5 sm:justify-center">
              <Code2 className="h-5 w-5 text-primary" />

              <div>
                <p className="text-sm font-semibold">
                  MERN + Next.js
                </p>

                <p className="text-xs text-muted-foreground">
                  Primary Technology Stack
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
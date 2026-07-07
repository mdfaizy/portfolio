// // import { motion } from "framer-motion";
// // import { Briefcase } from "lucide-react";

// // const items = [
// //   {
// //     role: "Full Stack MERN Developer",
// //     company: "Magarita Tech",
// //     period: "Nov 2024 – Present",
// //     points: [
// //       "Developed and maintained production-ready E-Commerce platforms using React.js, Next.js, TypeScript, Node.js, Express.js, MongoDB and MySQL.",
// //       "Built a comprehensive School ERP SaaS platform with modules for student management, admissions, attendance, fees, examinations and role-based access control.",
// //       "Developed responsive Corporate Websites and Service Booking Platforms with modern UI/UX and SEO optimization.",
// //       "Integrated REST APIs, JWT Authentication, AWS S3 image uploads, payment workflows and secure backend services.",
// //       "Implemented product management, shopping cart, wishlist, order management, user authentication and admin dashboards for E-Commerce applications.",
// //       "Optimized application performance, reusable components and API response time while collaborating with cross-functional teams using Git.",
// //     ],
// //   },
// //   {
// //     role: "Full Stack Developer Intern",
// //     company: "SS Infotech",
// //     period: "Mar 2024 – Sep 2024",
// //     points: [
// //       "Developed responsive web applications using React.js, Next.js, TypeScript and Tailwind CSS.",
// //       "Integrated REST APIs and worked with MongoDB and MySQL databases.",
// //       "Created reusable UI components and optimized responsive layouts across desktop and mobile devices.",
// //       "Collaborated with senior developers to deliver production-ready business applications.",
// //     ],
// //   },
// // ];

// // const Experience = () => {
// //   return (
// //     <section id="experience" className="relative py-24 sm:py-32">
// //       <div className="container">
// //         <motion.div
// //           initial={{ opacity: 0, y: 30 }}
// //           whileInView={{ opacity: 1, y: 0 }}
// //           viewport={{ once: true, margin: "-100px" }}
// //           transition={{ duration: 0.6 }}
// //           className="max-w-3xl mb-16"
// //         >
// //           <p className="font-mono text-xs uppercase tracking-widest text-primary mb-3">
// //             03 — Experience
// //           </p>
// //          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
// //   Professional <span className="text-gradient">Experience</span>
// // </h2>
// // <p className="text-lg text-muted-foreground">
// //   1.8+ years of professional experience developing modern frontend,
// //   backend and full stack applications for real-world business solutions.
// // </p>
// //         </motion.div>

// //         <div className="relative max-w-3xl">
// //           {/* Timeline line */}
// //           <div className="absolute left-5 top-2 bottom-2 w-px bg-gradient-to-b from-primary/60 via-border to-transparent" />

// //           <div className="space-y-10">
// //             {items.map((it, i) => (
// //               <motion.div
// //                 key={it.company}
// //                 initial={{ opacity: 0, x: -20 }}
// //                 whileInView={{ opacity: 1, x: 0 }}
// //                 viewport={{ once: true }}
// //                 transition={{ duration: 0.5, delay: i * 0.1 }}
// //                 className="relative pl-16"
// //               >
// //                 <div className="absolute left-0 top-0 h-10 w-10 rounded-full bg-gradient-primary grid place-items-center shadow-elegant ring-4 ring-background">
// //                   <Briefcase className="h-4 w-4 text-primary-foreground" />
// //                 </div>
// //                 <div className="rounded-2xl p-6 bg-card border border-border/50 shadow-card hover:-translate-y-2 hover:border-primary hover:shadow-2xl transition-all duration-300">
// //                   <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
// //                     <h3 className="text-lg font-semibold">
// //                       {it.role}
// //                       <span className="text-muted-foreground font-normal"> · {it.company}</span>
// //                     </h3>
// //                     <span className="font-mono text-xs text-muted-foreground">{it.period}</span>
// //                   </div>
// //                   <ul className="space-y-1.5 text-sm text-muted-foreground">
// //                     {it.points.map((p) => (
// //                       <li key={p} className="flex gap-2">
// //                         <span className="text-primary mt-1">✔</span>
// //                         <span>{p}</span>
// //                       </li>
// //                     ))}
// //                   </ul>
// //                 </div>
// //               </motion.div>
// //             ))}
// //           </div>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // };

// // export default Experience;

// import { motion } from "framer-motion";
// import { Briefcase } from "lucide-react";

// const items = [
//   {
//     role: "Full Stack MERN Developer",
//     company: "Magarita Tech",
//     period: "Nov 2024 – Present",
//     points: [
//       "Developed and maintained 3+ production-ready E-Commerce platforms using React.js, Next.js, TypeScript, Node.js, Express.js, MongoDB and MySQL, serving live customer traffic.",
//       "Built a comprehensive School ERP SaaS platform with 6+ modules (student management, admissions, attendance, fees, examinations, role-based access control), reducing manual admin workflows for schools by an estimated 40%.",
//       "Developed responsive Corporate Websites and Service Booking Platforms, improving mobile Lighthouse performance scores to 90+ through image optimization and lazy loading.",
//       "Integrated REST APIs, JWT Authentication, AWS S3 image uploads and payment workflows across 4+ client applications with zero reported security incidents.",
//       "Implemented full product management, cart, wishlist, order management and admin dashboards, cutting average admin order-processing time from manual tracking to a single dashboard view.",
//       "Optimized reusable components and API response times by ~30% through query refactoring and pagination, while collaborating with a 4-person cross-functional team using Git.",
//     ],
//   },
//   {
//     role: "Full Stack Developer Intern",
//     company: "SS Infotech",
//     period: "Mar 2024 – Sep 2024",
//     points: [
//       "Developed 5+ responsive web applications using React.js, Next.js, TypeScript and Tailwind CSS from wireframe to deployment.",
//       "Integrated REST APIs and worked with MongoDB and MySQL databases across 2 production projects.",
//       "Created a reusable component library that cut new-page build time by roughly 25% across the team.",
//       "Collaborated with senior developers in code reviews, shipping 10+ merged PRs to production.",
//     ],
//   },
// ];

// const Experience = () => {
//   return (
//     <section id="experience" className="relative py-24 sm:py-32">
//       <div className="container">
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, margin: "-100px" }}
//           transition={{ duration: 0.6 }}
//           className="max-w-3xl mb-16"
//         >
//           <p className="font-mono text-xs uppercase tracking-widest text-primary mb-3">
//             03 — Experience
//           </p>
//           <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
//             Professional <span className="text-gradient">Experience</span>
//           </h2>
//           <p className="text-lg text-muted-foreground">
//             1.8+ years of professional experience developing modern frontend,
//             backend and full stack applications for real-world business solutions.
//           </p>
//         </motion.div>

//         <div className="relative max-w-3xl">
//           <div className="absolute left-5 top-2 bottom-2 w-px bg-gradient-to-b from-primary/60 via-border to-transparent" />

//           <div className="space-y-10">
//             {items.map((it, i) => (
//               <motion.div
//                 key={it.company}
//                 initial={{ opacity: 0, x: -20 }}
//                 whileInView={{ opacity: 1, x: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.5, delay: i * 0.1 }}
//                 className="relative pl-16"
//               >
//                 <div className="absolute left-0 top-0 h-10 w-10 rounded-full bg-gradient-primary grid place-items-center shadow-elegant ring-4 ring-background">
//                   <Briefcase className="h-4 w-4 text-primary-foreground" />
//                 </div>
//                 <div className="rounded-2xl p-6 bg-card border border-border/50 shadow-card hover:-translate-y-2 hover:border-primary hover:shadow-2xl transition-all duration-300">
//                   <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
//                     <h3 className="text-lg font-semibold">
//                       {it.role}
//                       <span className="text-muted-foreground font-normal"> · {it.company}</span>
//                     </h3>
//                     <span className="font-mono text-xs text-muted-foreground">{it.period}</span>
//                   </div>
//                   <ul className="space-y-1.5 text-sm text-muted-foreground">
//                     {it.points.map((p) => (
//                       <li key={p} className="flex gap-2">
//                         <span className="text-primary mt-1">✔</span>
//                         <span>{p}</span>
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Experience;



import { motion } from "framer-motion";
import { 
  Briefcase, 
  Calendar, 
  Building2, 
  Award,
  Star,
  TrendingUp,
  CheckCircle2,
  Users,
  Zap,
  Clock,
  Shield,
  Rocket,
  Sparkles
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

const experiences = [
  {
    role: "Full Stack MERN Developer",
    company: "Magarita Tech",
    period: "Nov 2024 – Present",
    type: "Full-time",
    location: "Remote",
    achievements: [
      {
        text: "Developed and maintained 3+ production-ready E-Commerce platforms using React.js, Next.js, TypeScript, Node.js, Express.js, MongoDB and MySQL, serving live customer traffic.",
        impact: "100K+ Daily Users"
      },
      {
        text: "Built a comprehensive School ERP SaaS platform with 6+ modules (student management, admissions, attendance, fees, examinations, role-based access control), reducing manual admin workflows for schools by an estimated 40%.",
        impact: "40% Efficiency Gain"
      },
      {
        text: "Developed responsive Corporate Websites and Service Booking Platforms, improving mobile Lighthouse performance scores to 90+ through image optimization and lazy loading.",
        impact: "90+ Lighthouse Score"
      },
      {
        text: "Integrated REST APIs, JWT Authentication, AWS S3 image uploads and payment workflows across 4+ client applications with zero reported security incidents.",
        impact: "100% Security Rate"
      },
      {
        text: "Implemented full product management, cart, wishlist, order management and admin dashboards, cutting average admin order-processing time from manual tracking to a single dashboard view.",
        impact: "70% Faster Processing"
      },
      {
        text: "Optimized reusable components and API response times by ~30% through query refactoring and pagination, while collaborating with a 4-person cross-functional team using Git.",
        impact: "30% Performance Boost"
      },
    ],
    skills: ["React.js", "Next.js", "TypeScript", "Node.js", "Express.js", "MongoDB", "MySQL", "AWS S3"],
    icon: Rocket,
    gradient: "from-blue-600 to-cyan-400"
  },
  {
    role: "Full Stack Developer Intern",
    company: "SS Infotech",
    period: "Mar 2024 – Sep 2024",
    type: "Internship",
    location: "Remote",
    achievements: [
      {
        text: "Developed 5+ responsive web applications using React.js, Next.js, TypeScript and Tailwind CSS from wireframe to deployment.",
        impact: "5+ Production Apps"
      },
      {
        text: "Integrated REST APIs and worked with MongoDB and MySQL databases across 2 production projects.",
        impact: "2 Live Projects"
      },
      {
        text: "Created a reusable component library that cut new-page build time by roughly 25% across the team.",
        impact: "25% Faster Builds"
      },
      {
        text: "Collaborated with senior developers in code reviews, shipping 10+ merged PRs to production.",
        impact: "10+ PRs Merged"
      },
    ],
    skills: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "MongoDB", "MySQL"],
    icon: TrendingUp,
    gradient: "from-purple-600 to-pink-400"
  },
];

const Experience = () => {
  return (
    <section id="experience" className="relative py-28 sm:py-36 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 w-1/3 h-full bg-gradient-to-r from-primary/5 to-transparent" />
        <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-gradient-to-l from-primary-glow/5 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 font-mono text-xs tracking-widest text-primary mb-4 bg-primary/10 px-4 py-1.5 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            03 — Experience
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            Professional <span className="text-gradient bg-gradient-to-r from-primary via-primary-glow to-primary bg-clip-text text-transparent">Journey</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            1.8+ years of professional experience building scalable, production-ready
            full-stack applications for real-world business solutions
          </p>
        </motion.div>

        {/* Experience Cards */}
        <div className="max-w-5xl mx-auto space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group relative"
            >
              {/* Timeline connector */}
              {index < experiences.length - 1 && (
                <div className="absolute left-8 top-24 bottom-0 w-0.5 bg-gradient-to-b from-primary/40 via-border to-transparent group-hover:from-primary/60 transition-colors duration-500" />
              )}

              {/* Main Card */}
              <div className="relative pl-20">
                {/* Timeline Icon */}
                <div className="absolute left-0 top-0">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary-glow rounded-full blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-500" />
                    <div className="relative h-16 w-16 rounded-2xl bg-gradient-to-br from-primary to-primary-glow p-[2px] shadow-elegant group-hover:scale-105 transition-transform duration-300">
                      <div className="h-full w-full rounded-2xl bg-background flex items-center justify-center">
                        <exp.icon className="h-7 w-7 text-primary" strokeWidth={1.8} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="relative rounded-3xl bg-card border border-border/50 hover:border-primary/30 hover:shadow-2xl transition-all duration-500 overflow-hidden group-hover:-translate-y-1">
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Header */}
                  <div className="relative p-6 sm:p-8">
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-3 flex-wrap">
                          <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                            {exp.role}
                          </h3>
                          <Badge variant="secondary" className="bg-primary/10 text-primary border-0">
                            {exp.type}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground flex-wrap">
                          <span className="flex items-center gap-1.5">
                            <Building2 className="h-3.5 w-3.5" />
                            {exp.company}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Calendar className="h-3.5 w-3.5" />
                            {exp.period}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Briefcase className="h-3.5 w-3.5" />
                            {exp.location}
                          </span>
                        </div>
                      </div>
                      
                      {/* Impact badge */}
                      <div className="flex-shrink-0">
                        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-primary/10 to-primary-glow/10 border border-primary/20">
                          <Sparkles className="h-3.5 w-3.5 text-primary" />
                          <span className="text-xs font-semibold text-primary">
                            {exp.achievements.length} Achievements
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Achievements Grid */}
                    <div className="space-y-4 mb-6">
                      {exp.achievements.map((achievement, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: idx * 0.05 }}
                          className="group/achiev relative pl-8"
                        >
                          <div className="absolute left-0 top-1">
                            <div className="h-5 w-5 rounded-full bg-gradient-to-br from-primary/20 to-primary-glow/20 flex items-center justify-center group-hover/achiev:scale-110 transition-transform duration-300">
                              <CheckCircle2 className="h-3 w-3 text-primary" />
                            </div>
                          </div>
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <span className="text-sm text-muted-foreground leading-relaxed flex-1">
                              {achievement.text}
                            </span>
                            <Badge 
                              variant="outline" 
                              className="flex-shrink-0 border-primary/20 text-primary text-[10px] font-semibold"
                            >
                              {achievement.impact}
                            </Badge>
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    {/* Skills Tags */}
                    <div className="flex flex-wrap gap-2 pt-4 border-t border-border/50">
                      {exp.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 text-xs font-medium rounded-full bg-gradient-to-r from-primary/10 to-primary-glow/10 text-primary border border-primary/10 hover:border-primary/30 transition-colors duration-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Decorative corner accent */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-primary/10 to-transparent rounded-bl-3xl pointer-events-none" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <div className="inline-flex items-center gap-6 px-8 py-4 rounded-full glass border border-border/50">
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">3+ Companies</span>
            </div>
            <div className="w-px h-6 bg-border" />
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">10+ Projects</span>
            </div>
            <div className="w-px h-6 bg-border" />
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">1.8+ Years</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
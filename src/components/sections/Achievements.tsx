// import { motion } from "framer-motion";
// import { Award, Code2, Database } from "lucide-react";

// const items = [
//   {
//     icon: Code2,
//     title: "Production Web Applications",
//     body: "Successfully developed and delivered School ERP SaaS, E-Commerce Platforms, Corporate Websites and Service Booking applications using the MERN stack.",
//   },
//   {
//     icon: Database,
//     title: "Full Stack Development",
//     body: "Built scalable REST APIs, JWT Authentication, Role-Based Access Control, MongoDB/MySQL integration and responsive admin dashboards.",
//   },
//   {
//     icon: Award,
//     title: "Modern Tech Stack",
//     body: "Hands-on experience with React.js, Next.js, TypeScript, Node.js, Express.js, MongoDB, MySQL, Redux Toolkit, Tailwind CSS, AWS S3 and Git.",
//   },
// ];

// const Achievements = () => {
//   return (
//     <section id="achievements" className="relative py-24 sm:py-32">
//       <div className="container">
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, margin: "-100px" }}
//           transition={{ duration: 0.6 }}
//           className="max-w-3xl mb-16"
//         >
//           <p className="font-mono text-xs uppercase tracking-widest text-primary mb-3">
//             05 — Achievements
//           </p>
//          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
//   Professional <span className="text-gradient">Highlights</span>
// </h2>
// <p className="mt-5 text-lg text-muted-foreground">
//   Highlights from the real-world projects and technologies I have worked with as a
//   Frontend, Backend and Full Stack MERN Developer.
// </p>
//         </motion.div>

//         <div className="grid md:grid-cols-3 gap-4">
//           {items.map((it, i) => (
//             <motion.div
//               key={it.title}
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.5, delay: i * 0.1 }}
//               className="relative rounded-2xl p-6 bg-gradient-card border border-border/50 shadow-card overflow-hidden"
//             >
//               <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full bg-primary/10 blur-2xl" />
//               <div className="relative">
//                 <div className="h-11 w-11 rounded-xl bg-gradient-primary grid place-items-center mb-4 shadow-elegant">
//                   <it.icon className="h-5 w-5 text-primary-foreground" />
//                 </div>
//                 <h3 className="font-semibold text-lg mb-1.5">{it.title}</h3>
//                 <p className="text-sm text-muted-foreground">{it.body}</p>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Achievements;

import { motion, useReducedMotion } from "framer-motion";
import {
  Award,
  Code2,
  Database,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

const items = [
  {
    icon: Code2,
    number: "01",
    title: "Production Web Applications",
    body: "Developed and delivered School ERP SaaS, E-Commerce platforms, corporate websites, and service-booking applications using modern full-stack technologies.",
    highlights: [
      "School ERP SaaS",
      "E-Commerce",
      "Corporate Websites",
      "Service Booking",
    ],
  },
  {
    icon: Database,
    number: "02",
    title: "Full Stack Development",
    body: "Built complete web application features across frontend, backend, authentication, APIs, databases, and responsive admin dashboards.",
    highlights: [
      "REST APIs",
      "JWT Authentication",
      "RBAC",
      "MongoDB / MySQL",
    ],
  },
  {
    icon: Award,
    number: "03",
    title: "Modern Tech Stack",
    body: "Hands-on experience with modern JavaScript technologies and production development tools across frontend, backend, database, and deployment workflows.",
    highlights: [
      "React.js / Next.js",
      "TypeScript / Node.js",
      "MongoDB / MySQL",
      "AWS / Git",
    ],
  },
];

const Achievements = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="achievements"
      className="relative overflow-hidden py-20 sm:py-24 lg:py-28"
    >
      {/* =========================================================
          BACKGROUND DECORATION
      ========================================================= */}

      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[10%] top-20 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />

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
          <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 font-mono text-xs tracking-widest text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />

            05 — HIGHLIGHTS
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Professional{" "}
            <span className="bg-gradient-to-r from-primary via-primary-glow to-primary bg-clip-text text-transparent">
              Highlights
            </span>
          </h2>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            A quick overview of the type of applications I build and the
            technologies I work with across the full development lifecycle.
          </p>
        </motion.div>

        {/* =========================================================
            HIGHLIGHT CARDS
        ========================================================= */}

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {items.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.title}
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
                  delay: shouldReduceMotion ? 0 : index * 0.1,
                }}
                className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card/70 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-elegant sm:p-7"
              >
                {/* Hover glow */}

                <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-primary/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

                <div className="relative">
                  {/* =================================================
                      TOP ROW
                  ================================================= */}

                  <div className="mb-6 flex items-start justify-between">
                    {/* Icon */}

                    <div className="grid h-12 w-12 place-items-center rounded-xl border border-primary/20 bg-primary/10 text-primary transition-all duration-300 group-hover:border-primary/30 group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon
                        className="h-5 w-5"
                        aria-hidden="true"
                      />
                    </div>

                    {/* Number */}

                    <span className="font-mono text-xs tracking-widest text-muted-foreground/40">
                      {item.number}
                    </span>
                  </div>

                  {/* =================================================
                      TITLE
                  ================================================= */}

                  <h3 className="text-lg font-semibold tracking-tight text-foreground">
                    {item.title}
                  </h3>

                  {/* =================================================
                      DESCRIPTION
                  ================================================= */}

                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    {item.body}
                  </p>

                  {/* Divider */}

                  <div className="my-5 h-px bg-border/60" />

                  {/* =================================================
                      HIGHLIGHTS
                  ================================================= */}

                  <div className="space-y-2.5">
                    {item.highlights.map((highlight) => (
                      <div
                        key={highlight}
                        className="flex items-center gap-2 text-xs text-muted-foreground"
                      >
                        <CheckCircle2
                          className="h-3.5 w-3.5 shrink-0 text-primary"
                          aria-hidden="true"
                        />

                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>

                  {/* Bottom accent */}

                  <div className="mt-6 flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground/50">
                      Full Stack Focus
                    </span>

                    <ArrowUpRight
                      className="h-4 w-4 text-muted-foreground/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* =========================================================
            BOTTOM SUMMARY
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
          className="mt-8"
        >
          <div className="flex flex-col gap-4 rounded-2xl border border-border/60 bg-card/40 p-5 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
                Development Focus
              </p>

              <p className="mt-1 text-sm text-muted-foreground">
                Building scalable, maintainable and production-ready web
                applications.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                "React",
                "Next.js",
                "Node.js",
                "MongoDB",
                "MySQL",
                "TypeScript",
              ].map((technology) => (
                <span
                  key={technology}
                  className="rounded-full border border-primary/15 bg-primary/5 px-3 py-1 text-xs font-medium text-primary"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Achievements;
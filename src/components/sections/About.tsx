import { motion, useReducedMotion } from "framer-motion";
import { Code2, Database, Server, ShieldCheck } from "lucide-react";

const pillars = [
  {
    index: "01",
    icon: Code2,
    title: "Frontend Engineering",
    description:
      "Building responsive, accessible interfaces with React.js, Next.js, TypeScript, Redux Toolkit, and Tailwind CSS with attention to performance and clean component boundaries.",
  },
  {
    index: "02",
    icon: Server,
    title: "REST APIs & Full Stack",
    description:
      "Designing and integrating Node.js and Express.js backend services with structured validation, error handling, file uploads, and third-party payment integrations.",
  },
  {
    index: "03",
    icon: Database,
    title: "Database Design & Optimization",
    description:
      "Modeling relational and document schemas in MySQL, MongoDB, Prisma ORM, and TypeORM with indexing and query optimization for responsive data workflows.",
  },
  {
    index: "04",
    icon: ShieldCheck,
    title: "Auth, RBAC & Production",
    description:
      "Implementing JWT authentication, Role-Based Access Control (RBAC), and handling VPS/Vercel deployments, Nginx reverse proxies, and production debugging.",
  },
];

const About = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-border/60 bg-surface/40 py-20 sm:py-24 lg:py-28"
    >
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.15fr] lg:gap-16">
          {/* Editorial introduction */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45 }}
            className="space-y-6"
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                01 / About
              </p>
              <h2
                id="about-heading"
                className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
              >
                Engineering web applications from interface to database.
              </h2>
            </div>

            <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                I am a Frontend and Full Stack Developer with 2+ years of
                experience building production web applications across{" "}
                <span className="font-medium text-foreground">
                  SaaS platforms, e-commerce systems, and healthcare/laboratory workflows
                </span>
                .
              </p>
              <p>
                My frontend work centers on{" "}
                <span className="font-medium text-foreground">
                  React.js, Next.js, and TypeScript
                </span>
                —translating product requirements into predictable state management,
                reusable UI architecture, and clean user interactions.
              </p>
              <p>
                Beyond the UI, I work across the stack on{" "}
                <span className="font-medium text-foreground">
                  REST API development and integration, database design and optimization,
                  authentication and authorization, and Role-Based Access Control (RBAC)
                </span>
                , seeing features through from development to deployment and production
                debugging.
              </p>
            </div>

            <div className="border-l-2 border-primary/60 pl-4">
              <p className="text-sm font-medium text-foreground">
                Engineering Philosophy
              </p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                Keep interfaces uncluttered, type contracts strict, queries indexed,
                and codebases easy for the next engineer to read and extend.
              </p>
            </div>
          </motion.div>

          {/* Structured discipline grid */}
          <div className="grid gap-4 sm:grid-cols-2">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.article
                  key={pillar.title}
                  initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{
                    duration: 0.4,
                    delay: shouldReduceMotion ? 0 : idx * 0.06,
                  }}
                  className="group flex flex-col justify-between rounded-2xl border border-border/80 bg-card/80 p-6 transition-colors duration-200 hover:border-primary/40"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="grid h-10 w-10 place-items-center rounded-xl border border-border/80 bg-surface text-primary transition-colors group-hover:border-primary/40 group-hover:bg-primary/10">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs text-muted-foreground/60">
                        {pillar.index}
                      </span>
                    </div>

                    <h3 className="mt-5 text-base font-semibold tracking-tight text-foreground">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {pillar.description}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

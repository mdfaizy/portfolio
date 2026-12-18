import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  Code2,
  Database,
  Layers,
} from "lucide-react";

const items = [
  {
    icon: Code2,
    number: "01",
    title: "Production Web Applications",
    body: "Delivered multi-tenant School ERP SaaS, diagnostic LIMS (Mithla Lab), E-Commerce storefronts (Magbee), corporate sites, and booking applications.",
    highlights: [
      "Mithla Lab (LIMS)",
      "Magbee E-Commerce",
      "School ERP SaaS",
      "Service Booking Apps",
    ],
    footerLabel: "Product Delivery",
  },
  {
    icon: Database,
    number: "02",
    title: "Full Stack & API Engineering",
    body: "Built end-to-end features across responsive React/Next.js interfaces, secure Node.js/Express REST APIs, authentication, RBAC, and admin dashboards.",
    highlights: [
      "REST APIs & Validation",
      "JWT Authentication",
      "Role-Based Access (RBAC)",
      "Real-Time Socket.io",
    ],
    footerLabel: "Backend & Security",
  },
  {
    icon: Award,
    number: "03",
    title: "Databases & Production Ops",
    body: "Designed relational and NoSQL schemas in MySQL and MongoDB with Prisma ORM, AWS S3 storage, Nginx reverse proxies, and cloud deployments.",
    highlights: [
      "React.js & Next.js",
      "TypeScript & Node.js",
      "MySQL, MongoDB & Prisma",
      "AWS S3, Nginx & Vercel",
    ],
    footerLabel: "Infrastructure & Stack",
  },
] as const;

const lifecycleStack = [
  "React.js",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Prisma",
  "MySQL",
  "MongoDB",
  "AWS S3",
] as const;

const Achievements = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="achievements"
      aria-labelledby="highlights-heading"
      className="relative overflow-hidden py-24 sm:py-28 lg:py-32"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-16 h-80 w-80 rounded-full bg-primary/[0.04] blur-3xl" />
        <div className="absolute bottom-10 right-1/4 h-80 w-80 rounded-full bg-primary-glow/[0.04] blur-3xl" />
      </div>

      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.45 }}
          className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3.5 py-1 font-mono text-xs tracking-widest text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              05 — HIGHLIGHTS
            </p>

            <h2
              id="highlights-heading"
              className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl"
            >
              Professional{" "}
              <span className="bg-gradient-to-r from-primary via-primary-glow to-primary bg-clip-text text-transparent">
                Highlights
              </span>
            </h2>

            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              A quick overview of the type of applications I build and the
              technologies I work with across the full development lifecycle.
            </p>
          </div>

          <a
            href="#projects"
            className="group inline-flex w-fit items-center gap-1.5 rounded-full border border-border/70 bg-card/70 px-4 py-2 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
          >
            <span>See all projects</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </motion.div>

        {/* Highlight Cards — Equal Height & Unified Width */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {items.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{
                  duration: 0.4,
                  delay: shouldReduceMotion ? 0 : index * 0.06,
                }}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/70 bg-card/85 p-6 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl sm:p-7"
              >
                <div className="pointer-events-none absolute -right-14 -top-14 h-36 w-36 rounded-full bg-primary/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

                <div className="relative flex flex-1 flex-col">
                  <div className="mb-5 flex items-start justify-between">
                    <div className="grid h-11 w-11 place-items-center rounded-xl border border-primary/20 bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs tracking-widest text-muted-foreground/60">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold tracking-tight text-foreground">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {item.body}
                  </p>

                  <div className="my-5 h-px bg-border/60" />

                  <ul className="space-y-2.5">
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-center gap-2.5 text-xs font-medium text-foreground/85"
                      >
                        <CheckCircle2
                          className="h-3.5 w-3.5 shrink-0 text-primary"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex items-center justify-between border-t border-border/50 pt-5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                      {item.footerLabel}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-muted-foreground/50 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom Summary Strip */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.45, delay: shouldReduceMotion ? 0 : 0.1 }}
          className="mt-8 flex flex-col justify-between gap-4 rounded-2xl border border-border/70 bg-card/60 p-5 backdrop-blur-sm sm:flex-row sm:items-center sm:px-7"
        >
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
              <Layers className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
                Development Focus
              </p>
              <p className="mt-0.5 text-sm text-muted-foreground">
                End-to-end delivery from UI components to database design and production deployment.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {lifecycleStack.map((technology) => (
              <span
                key={technology}
                className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1 font-mono text-xs font-medium text-primary"
              >
                {technology}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Achievements;

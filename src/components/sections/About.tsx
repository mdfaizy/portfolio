import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  ABOUT_EXPERTISE,
  ABOUT_HIGHLIGHTS,
  ABOUT_STATS,
} from "@/data/about";

const About = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative overflow-hidden py-24 sm:py-28 lg:py-32"
    >
      {/* Subtle Ambient Background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-20 h-80 w-80 rounded-full bg-primary/[0.04] blur-3xl" />
        <div className="absolute bottom-10 right-1/4 h-80 w-80 rounded-full bg-primary/[0.04] blur-3xl" />
      </div>

      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* =================================================================
              LEFT COLUMN — STORY, STATS & CTAS
          ================================================================= */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
          >
            <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-primary">
              01 — About Me
            </p>

            <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Building practical,{" "}
              <span className="bg-gradient-to-r from-primary via-primary-glow to-primary bg-clip-text text-transparent">
                scalable products.
              </span>
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                I&apos;m a{" "}
                <span className="font-semibold text-foreground">
                  Full Stack Software Engineer
                </span>{" "}
                with <span className="font-semibold text-foreground">2+ years</span>{" "}
                of experience taking web applications from database schema design
                and REST APIs through frontend polish and Linux VPS deployment.
              </p>
              <p>
                My work centers on{" "}
                <span className="font-medium text-foreground">
                  React.js, Next.js, TypeScript, Node.js, Express.js, MySQL, and
                  MongoDB
                </span>
                —shipped across multi-tenant School ERP platforms, diagnostic
                lab management software (Mithla Lab), and production e-commerce
                systems (Magbee).
              </p>
              <p>
                I prioritize clean architecture, predictable state management,
                and real-world usability so products stay fast, maintainable,
                and reliable in production.
              </p>
            </div>

            {/* Availability Line */}
            <div className="mt-7 inline-flex items-center gap-2.5 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-3.5 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Open to Full Stack & Frontend opportunities
            </div>

            {/* Clean 2x2 Metrics Strip */}
            <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4">
              {ABOUT_STATS.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-border/70 bg-card/70 p-4 backdrop-blur-sm transition-colors hover:border-primary/35"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                        {stat.value}
                      </span>
                      <Icon
                        className="h-4 w-4 text-primary/70"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-1 text-xs font-semibold text-foreground/90">
                      {stat.label}
                    </p>
                    <p className="mt-0.5 text-[11px] text-muted-foreground">
                      {stat.detail}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Actions */}
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="rounded-full px-6">
                <a href="#projects">
                  Explore My Work
                  <ChevronRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full px-6"
              >
                <a
                  href="https://www.linkedin.com/in/mdgmfaizy2002/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                  <ArrowUpRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
                </a>
              </Button>
            </div>
          </motion.div>

          {/* =================================================================
              RIGHT COLUMN — WHAT I DO & HIGHLIGHTS
          ================================================================= */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{
              duration: 0.5,
              delay: shouldReduceMotion ? 0 : 0.08,
            }}
            className="space-y-4 lg:col-span-6"
          >
            {/* Expertise List */}
            <div className="divide-y divide-border/60 rounded-2xl border border-border/70 bg-card/75 backdrop-blur-sm">
              {ABOUT_EXPERTISE.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="group flex items-start gap-4 p-5 transition-colors hover:bg-muted/30 sm:p-6"
                  >
                    <div
                      className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl border ${item.accent}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-base font-semibold tracking-tight text-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {item.summary}
                      </p>
                      <p className="mt-2 font-mono text-[11px] text-primary/85">
                        {item.stack}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Domain Highlights Card */}
            <div className="rounded-2xl border border-border/70 bg-card/50 p-5 backdrop-blur-sm sm:p-6">
              <p className="mb-4 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                Key Domains Delivered
              </p>
              <div className="grid gap-4 sm:grid-cols-3">
                {ABOUT_HIGHLIGHTS.map((highlight) => {
                  const Icon = highlight.icon;
                  return (
                    <div key={highlight.title} className="space-y-1.5">
                      <div className="flex items-center gap-2 text-foreground">
                        <Icon
                          className="h-4 w-4 text-primary"
                          aria-hidden="true"
                        />
                        <span className="text-xs font-semibold">
                          {highlight.title}
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed text-muted-foreground">
                        {highlight.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;

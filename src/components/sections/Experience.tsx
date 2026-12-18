import { motion, useReducedMotion } from "framer-motion";
import { Building2, Calendar, MapPin } from "lucide-react";
import { experiences, experienceHighlights } from "@/data/experience";

const Experience = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="experience"
      className="relative overflow-hidden py-24 sm:py-28 lg:py-32"
    >
      {/* Subtle Ambient Background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-20 h-80 w-80 rounded-full bg-primary/[0.04] blur-3xl" />
        <div className="absolute bottom-10 right-1/4 h-80 w-80 rounded-full bg-primary/[0.04] blur-3xl" />
      </div>

      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.5 }}
          className="mb-14 flex flex-col justify-between gap-6 border-b border-border/60 pb-10 sm:flex-row sm:items-end"
        >
          <div className="max-w-2xl">
            <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-primary">
              03 — Experience
            </p>
            <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Professional{" "}
              <span className="bg-gradient-to-r from-primary via-primary-glow to-primary bg-clip-text text-transparent">
                Journey
              </span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Building production web applications, SaaS platforms, and
              E-Commerce systems end-to-end.
            </p>
          </div>

          {/* Inline Highlights Strip */}
          <div className="flex flex-wrap gap-6 sm:gap-8">
            {experienceHighlights.map((item) => (
              <div key={item.label}>
                <p className="text-lg font-semibold tracking-tight text-foreground">
                  {item.value}
                </p>
                <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="relative space-y-10 md:space-y-12">
          {/* Vertical Spine */}
          <div
            className="absolute bottom-2 left-[11px] top-3 hidden w-px bg-border/70 md:block"
            aria-hidden="true"
          />

          {experiences.map((experience, index) => (
            <motion.article
              key={experience.id}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{
                duration: 0.45,
                delay: shouldReduceMotion ? 0 : index * 0.08,
              }}
              className="relative md:pl-12"
            >
              {/* Timeline Dot */}
              <div
                className="absolute left-0 top-2 hidden md:block"
                aria-hidden="true"
              >
                {experience.current ? (
                  <span className="relative flex h-6 w-6 items-center justify-center rounded-full border border-primary/30 bg-background">
                    <span className="absolute inline-flex h-2.5 w-2.5 animate-ping rounded-full bg-emerald-400 opacity-60" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  </span>
                ) : (
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border border-border bg-background">
                    <span className="h-2 w-2 rounded-full bg-muted-foreground/60" />
                  </span>
                )}
              </div>

              {/* Role Header Row */}
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                      {experience.role}
                    </h3>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                        experience.current
                          ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                          : "border-border/70 bg-muted/60 text-muted-foreground"
                      }`}
                    >
                      {experience.type}
                    </span>
                  </div>

                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5 font-medium text-foreground/90">
                      <Building2
                        className="h-3.5 w-3.5 text-primary"
                        aria-hidden="true"
                      />
                      {experience.company}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {experience.location}
                    </span>
                  </div>
                </div>

                {/* Right-aligned Period */}
                <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground sm:flex-col sm:items-end sm:gap-1">
                  <span className="inline-flex items-center gap-1.5 text-foreground/80">
                    <Calendar className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                    {experience.period}
                  </span>
                  <span className="text-[11px] text-muted-foreground/80">
                    {experience.duration}
                  </span>
                </div>
              </div>

              {/* Content Card */}
              <div className="mt-5 rounded-2xl border border-border/70 bg-card/70 p-5 shadow-sm backdrop-blur-sm transition-colors hover:border-primary/30 sm:p-6">
                <p className="text-sm font-medium leading-relaxed text-foreground/90">
                  {experience.summary}
                </p>

                <ul className="mt-4 space-y-2.5">
                  {experience.achievements.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/70"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Stack Pills */}
                <div className="mt-6 flex flex-wrap gap-1.5 border-t border-border/60 pt-4">
                  {experience.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-border/60 bg-background/70 px-2.5 py-1 font-mono text-[11px] font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;

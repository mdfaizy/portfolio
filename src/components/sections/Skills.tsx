import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Layers } from "lucide-react";
import {
  SKILL_GROUPS,
  CORE_STACK,
  type SkillCategoryId,
} from "@/data/skills";

const filterOptions: { id: SkillCategoryId; label: string }[] = [
  { id: "all", label: "All" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "database", label: "Database" },
  { id: "tools", label: "DevOps & Tools" },
];

const Skills = () => {
  const shouldReduceMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<SkillCategoryId>("all");

  const visibleGroups =
    activeFilter === "all"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.id === activeFilter);

  return (
    <section
      id="skills"
      className="relative overflow-hidden py-24 sm:py-28 lg:py-32"
    >
      {/* Subtle Ambient Background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-16 h-80 w-80 rounded-full bg-primary/[0.04] blur-3xl" />
        <div className="absolute bottom-10 right-1/4 h-80 w-80 rounded-full bg-primary/[0.04] blur-3xl" />
      </div>

      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header + Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.5 }}
          className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-primary">
              02 — Skills
            </p>
            <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Technical{" "}
              <span className="bg-gradient-to-r from-primary via-primary-glow to-primary bg-clip-text text-transparent">
                Expertise
              </span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              The languages, frameworks, databases, and infrastructure tools I
              use to ship production web applications.
            </p>
          </div>

          {/* Interactive Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {filterOptions.map((option) => {
              const isActive = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setActiveFilter(option.id)}
                  aria-pressed={isActive}
                  className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-all ${
                    isActive
                      ? "border-primary bg-primary text-primary-foreground shadow-sm"
                      : "border-border/70 bg-card/70 text-muted-foreground hover:border-primary/40 hover:text-foreground"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Skills Bento Grid (2x2 on Desktop for Better Readability) */}
        <motion.div
          layout
          className={`grid gap-5 ${
            visibleGroups.length === 1
              ? "grid-cols-1"
              : "grid-cols-1 md:grid-cols-2"
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleGroups.map((group, index) => {
              const Icon = group.icon;

              return (
                <motion.article
                  key={group.id}
                  layout
                  initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{
                    duration: 0.35,
                    delay: shouldReduceMotion ? 0 : index * 0.05,
                  }}
                  className="group flex flex-col rounded-2xl border border-border/70 bg-card/75 p-6 shadow-sm backdrop-blur-sm transition-all duration-300 hover:border-primary/35 hover:shadow-md sm:p-7"
                >
                  {/* Card Header */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div
                        className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl border ${group.accent}`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold tracking-tight text-foreground">
                          {group.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                          {group.description}
                        </p>
                      </div>
                    </div>

                    <span className="shrink-0 font-mono text-[11px] text-muted-foreground/70">
                      {group.items.length} skills
                    </span>
                  </div>

                  {/* Skill Pills */}
                  <div className="mt-6 flex flex-wrap gap-2 border-t border-border/60 pt-5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-border/60 bg-background/70 px-3 py-1.5 text-xs font-medium text-foreground/85 transition-colors duration-200 hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Clean Primary Stack Strip */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: shouldReduceMotion ? 0 : 0.1 }}
          className="mt-8 flex flex-col justify-between gap-4 rounded-2xl border border-border/70 bg-card/50 p-5 backdrop-blur-sm sm:flex-row sm:items-center sm:px-7"
        >
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
              <Layers className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">
                Core Production Stack
              </p>
              <p className="text-xs text-muted-foreground">
                Daily drivers across SaaS, E-Commerce, and API platforms
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {CORE_STACK.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1 font-mono text-xs font-medium text-primary"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;

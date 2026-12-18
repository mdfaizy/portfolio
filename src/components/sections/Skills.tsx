import { motion, useReducedMotion } from "framer-motion";
import { Cloud, Database, Monitor, Server } from "lucide-react";
import { skillCategories } from "@/data/portfolio";

const categoryIcons: Record<string, typeof Monitor> = {
  frontend: Monitor,
  backend: Server,
  databases: Database,
  "cloud-devops": Cloud,
};

const Skills = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-t border-border/60 bg-surface/40 py-20 sm:py-24 lg:py-28"
    >
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.45 }}
          className="mb-12 max-w-2xl"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
            03 / Technical Skills
          </p>
          <h2
            id="skills-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Core Technologies &amp; Tooling
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Organized across frontend UI engineering, backend APIs, databases,
            and production deployment infrastructure.
          </p>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((category, idx) => {
            const Icon = categoryIcons[category.id] ?? Monitor;
            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{
                  duration: 0.4,
                  delay: shouldReduceMotion ? 0 : idx * 0.06,
                }}
                className="group flex flex-col rounded-2xl border border-border/80 bg-card/85 p-6 transition-colors duration-200 hover:border-primary/45"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-border/80 bg-surface text-primary transition-colors group-hover:border-primary/40 group-hover:bg-primary/10">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs text-muted-foreground/60">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="mt-5 text-base font-semibold tracking-tight text-foreground">
                  {category.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  {category.subtitle}
                </p>

                <div className="my-4 h-px bg-border/60" />

                <ul className="flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-border/80 bg-surface/80 px-2.5 py-1 font-mono text-xs text-foreground/90 transition-colors hover:border-primary/40 hover:text-primary"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;

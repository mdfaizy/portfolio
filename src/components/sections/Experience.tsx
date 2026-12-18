import { motion, useReducedMotion } from "framer-motion";
import { Building2, Calendar, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { experiences } from "@/data/portfolio";

const Experience = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-t border-border/60 py-20 sm:py-24 lg:py-28"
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
            04 / Experience
          </p>
          <h2
            id="experience-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Professional Timeline
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Hands-on engineering experience shipping React.js, Next.js, Node.js,
            and database-driven business applications.
          </p>
        </motion.div>

        <div className="relative max-w-4xl">
          {/* Vertical timeline rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[11px] top-2 w-px bg-border sm:left-[15px]"
          />

          <div className="space-y-8">
            {experiences.map((exp, idx) => {
              const isCurrent = idx === 0;
              return (
                <motion.article
                  key={`${exp.company}-${exp.role}`}
                  initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{
                    duration: 0.45,
                    delay: shouldReduceMotion ? 0 : idx * 0.08,
                  }}
                  className="relative pl-9 sm:pl-12"
                >
                  {/* Timeline node */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-6 flex h-6 w-6 items-center justify-center rounded-full border sm:h-8 sm:w-8 ${
                      isCurrent
                        ? "border-primary/60 bg-primary/15"
                        : "border-border bg-card"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isCurrent ? "bg-primary" : "bg-muted-foreground/60"
                      }`}
                    />
                  </span>

                  <div className="rounded-2xl border border-border/80 bg-card/85 p-6 transition-colors duration-200 hover:border-primary/40 sm:p-7">
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="text-xl font-bold tracking-tight text-foreground">
                            {exp.role}
                          </h3>
                          <Badge
                            variant="secondary"
                            className="border border-border/70 bg-surface font-mono text-[11px] text-primary"
                          >
                            {exp.type}
                          </Badge>
                        </div>

                        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-muted-foreground">
                          <span className="inline-flex items-center gap-1.5 font-medium text-foreground/90">
                            <Building2 className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                            {exp.company}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                            {exp.location}
                          </span>
                        </div>
                      </div>

                      <span className="inline-flex w-fit items-center gap-1.5 rounded-md border border-border/70 bg-surface px-2.5 py-1 font-mono text-xs text-muted-foreground">
                        <Calendar className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                        {exp.duration}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                      {exp.summary}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-border/60 pt-4">
                      {exp.responsibilities.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-border/80 bg-surface px-2.5 py-1 font-mono text-[11px] text-foreground/85"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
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

export default Experience;

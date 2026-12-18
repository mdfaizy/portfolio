import { Suspense, lazy, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, BookOpen, ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { featuredProjects, type FeaturedProject } from "@/data/portfolio";

const ProjectCaseStudyModal = lazy(
  () => import("@/components/ProjectCaseStudyModal"),
);

const Projects = () => {
  const shouldReduceMotion = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState<FeaturedProject | null>(
    null,
  );

  const [leadProject, ...secondaryProjects] = featuredProjects;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-border/60 py-20 sm:py-24 lg:py-28"
    >
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.45 }}
          className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
              02 / Featured Projects
            </p>
            <h2
              id="projects-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
            >
              Selected Production &amp; Full Stack Work
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Real-world applications engineered across e-commerce, multi-tenant
              SaaS, and laboratory operations. Open any case study for
              architecture, responsibilities, and technical challenges.
            </p>
          </div>
          <Button
            asChild
            variant="outline"
            size="sm"
            className="w-fit border-border/80 bg-card/60"
          >
            <a
              href="https://github.com/mdfaizy"
              target="_blank"
              rel="noopener noreferrer"
              className="gap-2"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              GitHub Profile
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </Button>
        </motion.div>

        {/* Flagship Wide Project Card */}
        {leadProject && (
          <motion.article
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45 }}
            className="group mb-6 overflow-hidden rounded-2xl border border-border/80 bg-card/85 transition-colors duration-300 hover:border-primary/45"
          >
            <div className="grid items-stretch lg:grid-cols-[1.25fr_1fr]">
              {/* Screenshot showcase */}
              <div className="relative overflow-hidden border-b border-border/60 bg-surface lg:border-b-0 lg:border-r">
                <div className="aspect-[16/10] h-full w-full overflow-hidden">
                  <img
                    src={leadProject.image}
                    alt={leadProject.imageAlt}
                    loading="lazy"
                    width={1280}
                    height={800}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-background/40 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-20" />
                <div className="absolute left-4 top-4">
                  <Badge className="border-white/10 bg-background/85 font-mono text-[11px] font-medium text-foreground backdrop-blur-md hover:bg-background/90">
                    {leadProject.featuredLabel}
                  </Badge>
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-col justify-between p-6 sm:p-8">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-primary">
                    {leadProject.category}
                  </p>
                  <div className="mt-2 flex items-start justify-between gap-3">
                    <h3 className="text-2xl font-bold tracking-tight text-foreground">
                      {leadProject.title}
                    </h3>
                    {leadProject.liveUrl && (
                      <ArrowUpRight
                        className="mt-1 h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                    {leadProject.shortDescription}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {leadProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-border/80 bg-surface px-2.5 py-1 font-mono text-[11px] text-foreground/85"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-2.5 border-t border-border/60 pt-5">
                  <Button
                    type="button"
                    size="sm"
                    onClick={() => setSelectedProject(leadProject)}
                    className="gap-2"
                  >
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    View Case Study
                  </Button>

                  {leadProject.liveUrl && (
                    <Button
                      asChild
                      size="sm"
                      variant="outline"
                      className="border-border/80 bg-surface/60"
                    >
                      <a
                        href={leadProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="gap-1.5"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        Live Demo
                      </a>
                    </Button>
                  )}

                  {leadProject.githubUrl && (
                    <Button
                      asChild
                      size="sm"
                      variant="outline"
                      className="border-border/80 bg-surface/60"
                    >
                      <a
                        href={leadProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="gap-1.5"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        GitHub
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </motion.article>
        )}

        {/* Two-column Secondary Featured Cards */}
        <div className="grid gap-6 md:grid-cols-2">
          {secondaryProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{
                duration: 0.45,
                delay: shouldReduceMotion ? 0 : idx * 0.08,
              }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border/80 bg-card/85 transition-colors duration-300 hover:border-primary/45"
            >
              {/* Screenshot */}
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border/60 bg-surface">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  loading="lazy"
                  width={1280}
                  height={800}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-20" />
                <div className="absolute left-4 top-4">
                  <Badge className="border-white/10 bg-background/85 font-mono text-[11px] font-medium text-foreground backdrop-blur-md hover:bg-background/90">
                    {project.featuredLabel}
                  </Badge>
                </div>
              </div>

              {/* Body */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-primary">
                    {project.category}
                  </p>
                  <div className="mt-2 flex items-start justify-between gap-3">
                    <h3 className="text-xl font-bold tracking-tight text-foreground">
                      {project.title}
                    </h3>
                    {project.liveUrl && (
                      <ArrowUpRight
                        className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {project.shortDescription}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-border/80 bg-surface px-2.5 py-1 font-mono text-[11px] text-foreground/85"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-border/60 pt-5">
                  <Button
                    type="button"
                    size="sm"
                    onClick={() => setSelectedProject(project)}
                    className="gap-2"
                  >
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    View Case Study
                  </Button>

                  {project.liveUrl && (
                    <Button
                      asChild
                      size="sm"
                      variant="outline"
                      className="border-border/80 bg-surface/60"
                    >
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="gap-1.5"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        Live Demo
                      </a>
                    </Button>
                  )}

                  {project.githubUrl && (
                    <Button
                      asChild
                      size="sm"
                      variant="outline"
                      className="border-border/80 bg-surface/60"
                    >
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="gap-1.5"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        GitHub
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      <Suspense fallback={null}>
        <ProjectCaseStudyModal
          project={selectedProject}
          open={Boolean(selectedProject)}
          onOpenChange={(open) => {
            if (!open) setSelectedProject(null);
          }}
        />
      </Suspense>
    </section>
  );
};

export default Projects;

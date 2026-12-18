import { Suspense, lazy, useMemo, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  ExternalLink,
  FolderKanban,
  Github,
  Layers3,
  Sparkles,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  projects,
  PROJECT_FILTERS,
  type Project,
  type ProjectFilter,
} from "@/data/projects";

const ProjectCaseStudyModal = lazy(
  () => import("@/components/ProjectCaseStudyModal"),
);

type ProjectCardProps = {
  project: Project;
  index: number;
  shouldReduceMotion: boolean;
  onSelectCaseStudy: (project: Project) => void;
};

const ProjectCard = ({
  project,
  index,
  shouldReduceMotion,
  onSelectCaseStudy,
}: ProjectCardProps) => {
  const isClientWork = project.type === "Client Work";
  const hasDemo = project.demo !== "#" && Boolean(project.demo);
  const hasRepo = project.repo !== "#" && Boolean(project.repo);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -10 }}
      transition={{ duration: 0.35, delay: shouldReduceMotion ? 0 : index * 0.04 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/70 bg-card/85 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl"
    >
      {/* Media Frame */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
        <img
          src={project.image}
          alt={`${project.title} preview`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />

        <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-background/85 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-foreground backdrop-blur-md">
            <Layers3 className="h-3 w-3 text-primary" aria-hidden="true" />
            {project.category}
          </span>
        </div>

        <div className="absolute right-3.5 top-3.5">
          <span
            className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold backdrop-blur-md ${
              isClientWork
                ? "border-primary/30 bg-primary text-primary-foreground"
                : "border-border/60 bg-background/85 text-muted-foreground"
            }`}
          >
            {project.type}
          </span>
        </div>

        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between gap-2">
          {project.featured ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-primary/25 bg-background/90 px-2.5 py-0.5 text-[10px] font-medium text-primary backdrop-blur-md">
              <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
              Featured
            </span>
          ) : (
            <span />
          )}

          {project.highlight && (
            <span className="rounded-full border border-border/60 bg-background/85 px-2.5 py-0.5 font-mono text-[10px] text-foreground backdrop-blur-md">
              {project.highlight}
            </span>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold leading-snug tracking-tight text-foreground transition-colors group-hover:text-primary">
            {project.title}
          </h3>
          {hasDemo && (
            <ArrowUpRight
              className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
              aria-hidden="true"
            />
          )}
        </div>

        <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        {/* Stack */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-border/60 bg-background/70 px-2 py-0.5 font-mono text-[10px] font-medium text-muted-foreground"
            >
              {tech}
            </span>
          ))}
          {project.stack.length > 6 && (
            <span className="rounded-md border border-border/60 bg-background/70 px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
              +{project.stack.length - 6}
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="mt-auto flex flex-wrap gap-2 border-t border-border/60 pt-5">
          <Button
            type="button"
            size="sm"
            variant={hasDemo ? "outline" : "default"}
            onClick={() => onSelectCaseStudy(project)}
            className="flex-1 gap-1.5"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            Case Study
          </Button>

          {hasDemo && (
            <Button asChild size="sm" className="flex-1 gap-1.5">
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title} live site`}
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                Live Site
              </a>
            </Button>
          )}

          {hasRepo && (
            <Button asChild size="sm" variant="outline" className="gap-1.5">
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} repository`}
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                Code
              </a>
            </Button>
          )}
        </div>
      </div>
    </motion.article>
  );
};

const Projects = () => {
  const [filter, setFilter] = useState<ProjectFilter>("All");
  const [showAll, setShowAll] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const filteredProjects = useMemo(() => {
    if (filter === "All") return projects;
    return projects.filter((project) => project.category === filter);
  }, [filter]);

  const visibleProjects = showAll
    ? filteredProjects
    : filteredProjects.slice(0, 6);

  const handleFilterChange = (nextFilter: ProjectFilter) => {
    setFilter(nextFilter);
    setShowAll(false);
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative overflow-hidden py-24 sm:py-28 lg:py-32"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[12%] top-20 h-72 w-72 rounded-full bg-primary/[0.05] blur-3xl" />
        <div className="absolute bottom-10 right-[12%] h-80 w-80 rounded-full bg-primary/[0.05] blur-3xl" />
      </div>

      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.45 }}
          className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3.5 py-1 font-mono text-xs tracking-widest text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              04 — PROJECTS
            </p>
            <h2
              id="projects-heading"
              className="text-4xl font-bold tracking-tight sm:text-5xl"
            >
              Selected{" "}
              <span className="bg-gradient-to-r from-primary via-primary-glow to-primary bg-clip-text text-transparent">
                Work
              </span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Production systems across healthcare SaaS, commerce, multi-tenant
              ERPs, and service platforms. Click any project&apos;s Case Study
              for architecture and technical details.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {PROJECT_FILTERS.map((item) => {
              const active = filter === item;
              const count =
                item === "All"
                  ? projects.length
                  : projects.filter((p) => p.category === item).length;

              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => handleFilterChange(item)}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-medium transition-all ${
                    active
                      ? "border-primary bg-primary text-primary-foreground shadow-sm"
                      : "border-border/70 bg-card/70 text-muted-foreground hover:border-primary/40 hover:text-foreground"
                  }`}
                >
                  <span>{item}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.2 font-mono text-[10px] ${
                      active
                        ? "bg-primary-foreground/20 text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          layout
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                shouldReduceMotion={Boolean(shouldReduceMotion)}
                onSelectCaseStudy={setSelectedProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className="rounded-2xl border border-dashed border-border/70 bg-card/50 p-12 text-center">
            <FolderKanban className="mx-auto h-8 w-8 text-muted-foreground" />
            <p className="mt-3 text-sm text-muted-foreground">
              No projects found in this category.
            </p>
          </div>
        )}

        {filteredProjects.length > 6 && (
          <div className="mt-10 flex justify-center">
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowAll((current) => !current)}
              className="rounded-full px-7"
            >
              {showAll ? "Show Less" : `View All (${filteredProjects.length})`}
            </Button>
          </div>
        )}

        <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-border/70 bg-card/60 p-5 backdrop-blur-sm sm:flex-row sm:items-center sm:p-6">
          <div className="flex items-center gap-3.5">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
              <Github className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-semibold">More projects on GitHub</p>
              <p className="text-xs text-muted-foreground">
                Explore additional experiments, utilities, and open-source builds.
              </p>
            </div>
          </div>

          <Button asChild variant="outline" size="sm" className="rounded-full">
            <a
              href="https://github.com/mdfaizy"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit GitHub
              <ArrowUpRight className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </Button>
        </div>
      </div>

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

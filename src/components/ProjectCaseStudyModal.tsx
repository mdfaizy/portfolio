import {
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  Wrench,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Project } from "@/data/projects";

interface ProjectCaseStudyModalProps {
  project: Project | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const ProjectCaseStudyModal = ({
  project,
  open,
  onOpenChange,
}: ProjectCaseStudyModalProps) => {
  if (!project) return null;

  const hasDemo = project.demo !== "#" && Boolean(project.demo);
  const hasRepo = project.repo !== "#" && Boolean(project.repo);
  const { caseStudy } = project;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto border-border/80 bg-card p-0 text-card-foreground sm:rounded-2xl">
        <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border/60 bg-muted">
          <img
            src={project.image}
            alt={`${project.title} preview`}
            className="h-full w-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
          <div className="absolute bottom-4 left-6 right-12 flex flex-wrap items-center gap-2">
            <Badge className="border-primary/30 bg-primary/15 font-mono text-[11px] font-medium text-primary hover:bg-primary/20">
              {project.category} · {project.type}
            </Badge>
            {project.highlight && (
              <Badge
                variant="secondary"
                className="border border-border/70 bg-background/85 font-mono text-[11px] text-foreground backdrop-blur-sm"
              >
                {project.highlight}
              </Badge>
            )}
          </div>
        </div>

        <div className="space-y-6 p-6 sm:p-8">
          <DialogHeader className="space-y-2 text-left">
            <DialogTitle className="text-2xl font-bold tracking-tight sm:text-3xl">
              {project.title}
            </DialogTitle>
            <DialogDescription className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              {project.description}
            </DialogDescription>
          </DialogHeader>

          {(hasDemo || hasRepo) && (
            <div className="flex flex-wrap gap-3">
              {hasDemo && (
                <Button asChild size="sm" className="gap-2 rounded-full">
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    Visit Live Site
                  </a>
                </Button>
              )}
              {hasRepo && (
                <Button
                  asChild
                  size="sm"
                  variant="outline"
                  className="gap-2 rounded-full"
                >
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    View Repository
                  </a>
                </Button>
              )}
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-border/70 bg-background/50 p-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-primary">
                Problem Statement
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {caseStudy.problem}
              </p>
            </div>
            <div className="rounded-xl border border-border/70 bg-background/50 p-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-primary">
                Solution
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {caseStudy.solution}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-border/70 bg-background/40 p-4 sm:p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Layers className="h-4 w-4 text-primary" aria-hidden="true" />
              <h3>Solution &amp; Architecture</h3>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {caseStudy.architecture}
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
                <CheckCircle2 className="h-4 w-4 text-primary" aria-hidden="true" />
                Key Features
              </h3>
              <ul className="space-y-2">
                {caseStudy.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
                <Wrench className="h-4 w-4 text-primary" aria-hidden="true" />
                My Responsibilities
              </h3>
              <ul className="space-y-2">
                {caseStudy.contributions.map((item) => (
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
            </div>
          </div>

          <div>
            <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
              <AlertTriangle className="h-4 w-4 text-primary" aria-hidden="true" />
              Technical Challenges
            </h3>
            <ul className="space-y-2 rounded-xl border border-border/70 bg-background/40 p-4">
              {caseStudy.challenges.map((challenge) => (
                <li
                  key={challenge}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                    aria-hidden="true"
                  />
                  <span>{challenge}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              Technology Stack
            </p>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-border/80 bg-background/70 px-2.5 py-1 font-mono text-xs text-foreground/90"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ProjectCaseStudyModal;

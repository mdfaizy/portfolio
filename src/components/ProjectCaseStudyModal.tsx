import { CheckCircle2, ExternalLink, Github, Layers, Wrench, AlertTriangle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { FeaturedProject } from "@/data/portfolio";

interface ProjectCaseStudyModalProps {
  project: FeaturedProject | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const ProjectCaseStudyModal = ({
  project,
  open,
  onOpenChange,
}: ProjectCaseStudyModalProps) => {
  if (!project) return null;

  const { caseStudy } = project;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto border-border/80 bg-card p-0 text-card-foreground sm:rounded-2xl">
        <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border/60 bg-surface">
          <img
            src={project.image}
            alt={project.imageAlt}
            className="h-full w-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
          <div className="absolute bottom-4 left-6 right-12 flex flex-wrap items-center gap-2">
            <Badge className="border-primary/30 bg-primary/15 font-mono text-[11px] font-medium text-primary hover:bg-primary/20">
              {project.category}
            </Badge>
          </div>
        </div>

        <div className="space-y-6 p-6 sm:p-8">
          <DialogHeader className="space-y-2 text-left">
            <DialogTitle className="text-2xl font-bold tracking-tight sm:text-3xl">
              {project.title}
            </DialogTitle>
            <DialogDescription className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              {project.shortDescription}
            </DialogDescription>
          </DialogHeader>

          {/* Action links */}
          {(project.liveUrl || project.githubUrl) && (
            <div className="flex flex-wrap gap-3">
              {project.liveUrl && (
                <Button asChild size="sm" className="gap-2">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    Visit Live Site
                  </a>
                </Button>
              )}
              {project.githubUrl && (
                <Button asChild size="sm" variant="outline" className="gap-2">
                  <a
                    href={project.githubUrl}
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

          {/* Problem & Solution */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-border/70 bg-surface/60 p-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-primary">
                Problem Statement
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {caseStudy.problem}
              </p>
            </div>
            <div className="rounded-xl border border-border/70 bg-surface/60 p-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-primary">
                Solution
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {caseStudy.solution}
              </p>
            </div>
          </div>

          {/* Architecture */}
          <div className="rounded-xl border border-border/70 bg-surface/40 p-4 sm:p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Layers className="h-4 w-4 text-primary" aria-hidden="true" />
              <h3>Solution &amp; Architecture</h3>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {caseStudy.architecture}
            </p>
          </div>

          {/* Key Features & Contributions */}
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
                <CheckCircle2 className="h-4 w-4 text-primary" aria-hidden="true" />
                Key Features
              </h3>
              <ul className="space-y-2">
                {caseStudy.keyFeatures.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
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
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Technical Challenges */}
          <div>
            <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
              <AlertTriangle className="h-4 w-4 text-primary" aria-hidden="true" />
              Technical Challenges
            </h3>
            <ul className="space-y-2 rounded-xl border border-border/70 bg-surface/40 p-4">
              {caseStudy.challenges.map((challenge) => (
                <li
                  key={challenge}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  <span>{challenge}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Technology Stack */}
          <div>
            <p className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              Technology Stack
            </p>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-border/80 bg-surface px-2.5 py-1 font-mono text-xs text-foreground/90"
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

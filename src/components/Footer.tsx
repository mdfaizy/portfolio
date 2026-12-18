import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { navLinks, profile } from "@/data/portfolio";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/70 bg-background">
      <div className="container py-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <a
              href="#home"
              className="inline-flex items-center gap-1.5 text-lg font-semibold tracking-tight text-foreground"
            >
              <span>Faizy</span>
              <span className="font-mono text-sm font-medium text-primary">
                .dev
              </span>
            </a>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
              Frontend &amp; Full Stack Developer specializing in React.js,
              Next.js, TypeScript, Node.js, Prisma, MySQL, and MongoDB.
            </p>
            <p className="mt-3 font-mono text-xs text-muted-foreground">
              {profile.locations.join(" · ")}
            </p>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
              Navigation
            </p>
            <nav aria-label="Footer navigation" className="mt-4 grid grid-cols-2 gap-2.5">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
              Connect
            </p>
            <div className="mt-4 flex flex-col gap-2.5">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <Github className="h-4 w-4 text-primary" aria-hidden="true" />
                GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <Linkedin className="h-4 w-4 text-primary" aria-hidden="true" />
                LinkedIn
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <Mail className="h-4 w-4 text-primary" aria-hidden="true" />
                {profile.email}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-border/60 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-muted-foreground">
            © {year} MD Gul Moajjam Faizy. Built with React, TypeScript, Vite &amp; Tailwind CSS.
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border/80 bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

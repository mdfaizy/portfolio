import {
  ArrowUp,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { RESUME_ASSET } from "@/data/hero";
import BrandLogo from "@/components/BrandLogo";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
] as const;

const featuredLinks = [
  { label: "Mithla Lab (LIMS)", href: "https://www.mithlalab.com/", external: true },
  { label: "Magbee E-Commerce", href: "https://magbee.in", external: true },
  { label: "School SaaS ERP", href: "#projects", external: false },
  { label: "SS Infotech", href: "https://ssinfotechservice.com", external: true },
] as const;

const socialLinks = [
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/mdgmfaizy2002/",
  },
  {
    icon: Github,
    label: "GitHub",
    href: "https://github.com/mdfaizy",
  },
  {
    icon: Mail,
    label: "mdgmfaizy@gmail.com",
    href: "mailto:mdgmfaizy@gmail.com",
  },
] as const;

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-border/70 bg-card/30">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[10%] top-0 h-64 w-64 rounded-full bg-primary/[0.04] blur-3xl" />
        <div className="absolute bottom-0 right-[10%] h-64 w-64 rounded-full bg-primary-glow/[0.04] blur-3xl" />
      </div>

      <div className="container mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14">
        {/* Recruiter CTA Banner */}
        <div className="mb-12 flex flex-col items-start justify-between gap-5 rounded-2xl border border-border/70 bg-card/80 p-6 backdrop-blur-sm sm:flex-row sm:items-center sm:p-7">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
              Open to Frontend &amp; Full Stack Opportunities
            </div>
            <h3 className="mt-3 text-lg font-semibold tracking-tight text-foreground sm:text-xl">
              Hiring for React.js, Next.js, or Full Stack MERN roles?
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Available for full-time roles in Noida, Delhi NCR, Gurgaon, and Remote.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <Button asChild size="sm" variant="outline" className="rounded-full">
              <a href={RESUME_ASSET.pdfUrl} download={RESUME_ASSET.pdfFilename}>
                <Download className="mr-1.5 h-3.5 w-3.5 text-primary" aria-hidden="true" />
                Resume PDF
              </a>
            </Button>
            <Button
              asChild
              size="sm"
              className="rounded-full border-0 bg-gradient-primary text-primary-foreground"
            >
              <a href="#contact">
                Let&apos;s Talk
                <ArrowUpRight className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </Button>
          </div>
        </div>

        {/* Main Footer Columns */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.9fr_1fr_1.1fr]">
          {/* Brand */}
          <div className="max-w-sm">
            <a
              href="#home"
              className="group inline-flex items-center gap-3"
              aria-label="Go to top"
            >
              <BrandLogo size="md" />
              <span className="text-xl font-bold tracking-tight text-foreground">
                MD Gul Moajjam{" "}
                <span className="bg-gradient-to-r from-primary via-primary-glow to-primary bg-clip-text text-transparent">
                  Faizy
                </span>
              </span>
            </a>

            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Full Stack Developer with 2+ years of experience building scalable
              web applications with React.js, Next.js, TypeScript, Node.js,
              Prisma, MySQL, and MongoDB.
            </p>

            <p className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
              <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              Noida · Delhi NCR · Gurgaon · Remote
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
              Navigation
            </p>
            <nav aria-label="Footer navigation" className="mt-4 flex flex-col gap-2.5">
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="w-fit text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Featured Work */}
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
              Featured Work
            </p>
            <ul className="mt-4 flex flex-col gap-2.5">
              {featuredLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="group inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <span>{item.label}</span>
                    {item.external && (
                      <ArrowUpRight
                        className="h-3 w-3 opacity-50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
              Connect
            </p>
            <div className="mt-4 space-y-2">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                const isEmail = social.href.startsWith("mailto:");
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={isEmail ? undefined : "_blank"}
                    rel={isEmail ? undefined : "noopener noreferrer"}
                    className="group flex items-center gap-2.5 rounded-lg border border-transparent px-2.5 py-2 text-sm text-muted-foreground transition-colors hover:border-border/70 hover:bg-card/80 hover:text-foreground"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <span className="truncate">{social.label}</span>
                    {!isEmail && (
                      <ArrowUpRight
                        className="ml-auto h-3.5 w-3.5 opacity-0 transition-all group-hover:opacity-70"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="my-8 h-px bg-border/60" />

        {/* Bottom Bar */}
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-xs text-muted-foreground sm:text-sm">
            © {currentYear}{" "}
            <span className="font-medium text-foreground">
              MD Gul Moajjam Faizy
            </span>
            . All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <span className="hidden font-mono text-xs text-muted-foreground sm:inline">
              React · TypeScript · Tailwind CSS
            </span>
            <a
              href="#home"
              className="group inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/60 px-3.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
              aria-label="Back to top"
            >
              Back to Top
              <ArrowUp
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

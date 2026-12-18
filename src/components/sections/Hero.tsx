import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Terminal,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/portfolio";

const Hero = () => {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 16 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-screen items-center overflow-hidden pt-20 pb-14 lg:pt-24 lg:pb-16"
    >
      {/* Subtle architectural background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,hsl(var(--primary)/0.16),transparent)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border)/0.25)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.25)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_65%_55%_at_50%_20%,black,transparent)]" />
      </div>

      <div className="container">
        <motion.div
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: shouldReduceMotion ? 0 : 0.06 }}
          className="grid items-center gap-10 lg:grid-cols-[1.3fr_0.85fr] lg:gap-14"
        >
          {/* Left column — Core recruiter value proposition */}
          <div>
            {/* Availability & location strip */}
            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.4 }}
              className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-2"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                {profile.availability}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                {profile.locations.join(" · ")}
              </span>
            </motion.div>

            {/* Name & Role */}
            <motion.div variants={fadeUp} transition={{ duration: 0.4 }} className="space-y-1">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-primary sm:text-sm">
                {profile.name}
              </p>
              <p className="text-sm font-medium text-muted-foreground sm:text-base">
                {profile.title}
              </p>
            </motion.div>

            {/* Main H1 Headline */}
            <motion.h1
              variants={fadeUp}
              transition={{ duration: 0.45 }}
              className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]"
            >
              Building Digital Experiences That Combine{" "}
              <span className="text-gradient-accent">
                Design, Performance &amp; Engineering.
              </span>
            </motion.h1>

            {/* Concise professional summary */}
            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.45 }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-[1.0625rem]"
            >
              {profile.summary}
            </motion.p>

            {/* Tech stack bar */}
            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.45 }}
              className="mt-6 flex flex-wrap items-center gap-2"
            >
              {profile.coreStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-border/80 bg-surface/80 px-2.5 py-1 font-mono text-xs text-foreground/90"
                >
                  {tech}
                </span>
              ))}
            </motion.div>

            {/* Primary CTAs */}
            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.45 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Button asChild size="lg" className="group">
                <a href="#projects">
                  Explore My Work
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-border/90 bg-card/60 hover:border-primary/50 hover:bg-card"
              >
                <a href={profile.resumeUrl} download={profile.resumeFilename}>
                  <Download className="h-4 w-4 text-primary" aria-hidden="true" />
                  Download Resume
                </a>
              </Button>

              <Button
                asChild
                size="lg"
                variant="ghost"
                className="text-muted-foreground hover:text-foreground"
              >
                <a href="#contact">Let&apos;s Talk</a>
              </Button>
            </motion.div>
          </div>

          {/* Right column — Editorial developer spec card */}
          <motion.aside
            variants={fadeUp}
            transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : 0.1 }}
            aria-label="Developer snapshot"
            className="rounded-2xl border border-border/80 bg-card/85 p-6 backdrop-blur-sm"
          >
            <div className="flex items-center justify-between border-b border-border/70 pb-4">
              <div className="flex items-center gap-2.5">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary/15 text-primary">
                  <Terminal className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    engineer.profile
                  </p>
                  <p className="text-sm font-semibold text-foreground">
                    Full Stack MERN &amp; Next.js
                  </p>
                </div>
              </div>
              <span className="rounded-md border border-border/80 bg-surface px-2 py-0.5 font-mono text-[11px] text-primary">
                2+ Yrs Exp
              </span>
            </div>

            <dl className="mt-5 space-y-4 text-sm">
              <div className="flex flex-col gap-0.5 border-b border-border/50 pb-3">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Current Role
                </dt>
                <dd className="font-medium text-foreground">
                  Full Stack Developer at Magarita Tech
                </dd>
              </div>

              <div className="flex flex-col gap-0.5 border-b border-border/50 pb-3">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Core Engineering
                </dt>
                <dd className="text-muted-foreground">
                  React.js &amp; Next.js UI · REST APIs · RBAC · Relational &amp; NoSQL Databases
                </dd>
              </div>

              <div className="flex flex-col gap-0.5 border-b border-border/50 pb-3">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Target Roles
                </dt>
                <dd className="text-muted-foreground">
                  Frontend (React / Next.js) · Full Stack (MERN)
                </dd>
              </div>

              <div className="flex flex-col gap-0.5">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Preferred Locations
                </dt>
                <dd className="text-muted-foreground">
                  Noida · Delhi NCR · Gurgaon · Remote
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex items-center justify-between border-t border-border/70 pt-4">
              <span className="font-mono text-xs text-muted-foreground">
                Direct Links
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="grid h-8 w-8 place-items-center rounded-lg border border-border/80 bg-surface text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="grid h-8 w-8 place-items-center rounded-lg border border-border/80 bg-surface text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  aria-label="Send email"
                  className="grid h-8 w-8 place-items-center rounded-lg border border-border/80 bg-surface text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.aside>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

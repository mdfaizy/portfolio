import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2, ChevronDown, Download, Github, Linkedin, Mail, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

// ── Variants ──────────────────────────────────────────────────────────────────
const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };
const fadeIn  = { hidden: { opacity: 0 },        visible: { opacity: 1 } };

// ── Data ──────────────────────────────────────────────────────────────────────
const highlights = [
  { label: "2+ Years",   description: "Professional Experience" },
  { label: "MERN + Next",  description: "Primary Stack"           },
  { label: "Production",   description: "Web Applications"        },
];

const technologies = ["React.js", "Next.js", "TypeScript", "Node.js", "Express.js", "MongoDB", "MySQL"];

const expertise = [
  "Frontend Development",
  "Backend & REST API Development",
  "Database Design & Optimization",
  "Authentication & RBAC",
  "Real-time Applications",
  "SaaS Application Development",
];

const socials = [
  { icon: Github,   href: "https://github.com/mdfaizy",            label: "GitHub"   },
  { icon: Linkedin, href: "https://linkedin.com/in/mdgmfaizy2002", label: "LinkedIn" },
  { icon: Mail,     href: "mailto:mdgmfaizy@gmail.com",            label: "Email"    },
];

// ── Component ─────────────────────────────────────────────────────────────────
const Hero = () => {
  const shouldReduceMotion = useReducedMotion();

  const container = {
    hidden: {},
    visible: {
      transition: shouldReduceMotion ? {} : { staggerChildren: 0.08, delayChildren: 0.1 },
    },
  };

  const t = (delay = 0) => ({
    duration: shouldReduceMotion ? 0 : 0.55,
    delay: shouldReduceMotion ? 0 : delay,
  });

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative min-h-[calc(100vh-4rem)] overflow-hidden"
    >
      {/* ── Background ── */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        {!shouldReduceMotion && (
          <>
            <div className="absolute -left-32 top-1/4 h-80 w-80 rounded-full bg-primary/10 blur-3xl animate-float" />
            <div className="absolute -right-32 bottom-1/4 h-96 w-96 rounded-full bg-primary-glow/10 blur-3xl animate-float" style={{ animationDelay: "2s" }} />
          </>
        )}
        <div className="absolute left-1/2 top-1/2 h-[35rem] w-[35rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-3xl" />
        {/* Dot grid — more refined than line grid */}
        <div className="absolute inset-0 bg-[radial-gradient(hsl(var(--border)/0.5)_1px,transparent_1px)] bg-[size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]" />
      </div>

      <div className="container relative mx-auto flex min-h-[calc(100vh-4rem)] flex-col justify-center px-4 py-20 sm:py-24 lg:py-28">
        <motion.div initial="hidden" animate="visible" variants={container} className="w-full">

          <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-20">

            {/* ── LEFT ── */}
            <div className="max-w-3xl">

              {/* Availability badge */}
              <motion.div variants={fadeUp} className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-xs font-medium text-muted-foreground backdrop-blur-sm">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                </span>
                Open to Full Stack Developer Opportunities
              </motion.div>

              {/* Mono intro */}
              <motion.p variants={fadeUp} className="mb-2 font-mono text-sm font-medium tracking-widest text-primary">
                HELLO, I'M
              </motion.p>

              {/* Name */}
              <motion.h1 variants={fadeUp} className="text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl lg:text-[5rem] lg:leading-[1.03]">
                MD GUL
                <br />
                <span className="relative inline-block bg-gradient-to-r from-primary via-primary-glow to-primary bg-clip-text text-transparent">
                  MOAJJAM FAIZY
                  <span aria-hidden="true" className="absolute -bottom-1.5 left-0 h-0.5 w-full rounded-full bg-gradient-to-r from-primary/40 via-primary to-primary/40 blur-[2px]" />
                </span>
              </motion.h1>

              {/* Role */}
              <motion.div variants={fadeUp} className="mt-5 flex flex-wrap items-center gap-3">
                <h2 className="text-xl font-semibold sm:text-2xl">Full Stack Developer</h2>
                <span className="h-4 w-px bg-border" aria-hidden="true" />
                <p className="text-base text-muted-foreground">MERN · Next.js · TypeScript</p>
              </motion.div>

              {/* Value prop — trimmed: no repeated "scalable, production-ready" */}
              <motion.p variants={fadeUp} className="mt-5 max-w-xl text-base leading-7 text-muted-foreground">
                I build{" "}
                <span className="font-medium text-foreground">scalable, responsive, production-ready web applications</span>{" "}
                with a focus on clean architecture, performance, and reliable user experiences.
              </motion.p>

              {/* Tech pills */}
              <motion.div variants={fadeUp} className="mt-6 flex flex-wrap gap-2">
                {technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-border/60 bg-card/60 px-3 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur-sm transition-colors hover:border-primary/30 hover:text-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </motion.div>

              {/* CTAs */}
              <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center gap-3">
                <Button asChild size="lg" className="group relative overflow-hidden bg-gradient-primary text-primary-foreground shadow-elegant transition-all hover:shadow-glow">
                  <a href="#projects">
                    <span className="relative z-10 flex items-center gap-2">
                      View Projects
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                    {/* Diagonal shine sweep */}
                    <span aria-hidden="true" className="absolute inset-0 -translate-x-full skew-x-12 bg-white/15 transition-transform duration-500 group-hover:translate-x-full" />
                  </a>
                </Button>

                <Button asChild size="lg" variant="outline" className="border-border/70 bg-background/40 backdrop-blur-sm transition-all hover:border-primary/40 hover:bg-primary/5">
                  <a href="/" download="Md_Gul_Moajjam_Faizy_Resume.pdf">
                    <Download className="mr-2 h-4 w-4" aria-hidden="true" />
                    Download Resume
                  </a>
                </Button>
              </motion.div>

              {/* Socials */}
              <motion.div variants={fadeIn} className="mt-8 flex items-center gap-3">
                <span className="text-xs text-muted-foreground">Connect</span>
                <div className="h-px w-6 bg-border" aria-hidden="true" />
                {socials.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="grid h-9 w-9 place-items-center rounded-lg border border-border/60 bg-card/50 text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:bg-primary/5 hover:text-primary"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                ))}
              </motion.div>
            </div>

            {/* ── RIGHT — Recruiter card (desktop only) ── */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={t(0.3)}
              className="hidden lg:block"
            >
              <div className="relative">
                {/* Decorative shapes */}
                <div aria-hidden="true" className="absolute -bottom-4 -left-4 -z-10 h-24 w-24 rounded-2xl border border-primary/10 bg-primary/5" />
                <div aria-hidden="true" className="absolute -right-3 -top-3 -z-10 h-16 w-16 rounded-full border border-primary/10 bg-primary/5" />

                {/* Card */}
                <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-card/60 p-6 shadow-elegant backdrop-blur-xl">
                  <div aria-hidden="true" className="absolute right-0 top-0 h-40 w-40 rounded-full bg-primary/10 blur-3xl" />

                  <div className="relative space-y-5">
                    {/* Header */}
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">Developer Profile</p>
                        <h3 className="mt-1 text-lg font-semibold">Recruiter Snapshot</h3>
                      </div>
                      <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">
                        <Sparkles className="h-5 w-5" aria-hidden="true" />
                      </div>
                    </div>

                    {/* Highlights */}
                    <div className="space-y-2.5">
                      {highlights.map(({ label, description }) => (
                        <div key={label} className="flex items-center gap-3 rounded-xl border border-border/50 bg-background/40 px-3 py-2.5">
                          <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-primary/10">
                            <CheckCircle2 className="h-4 w-4 text-primary" aria-hidden="true" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold">{label}</p>
                            <p className="text-xs text-muted-foreground">{description}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="h-px bg-border/60" aria-hidden="true" />

                    {/* Expertise */}
                    <div>
                      <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-primary">Core Expertise</p>
                      <ul className="space-y-1.5">
                        {expertise.map((item) => (
                          <li key={item} className="flex items-center gap-2 text-xs text-muted-foreground">
                            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Availability footer */}
                    <div className="rounded-xl border border-green-500/15 bg-green-500/5 p-3">
                      <div className="flex items-center gap-2">
                        <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-green-500" aria-hidden="true" />
                        <span className="text-xs font-medium">Currently open to opportunities</span>
                      </div>
                      <p className="mt-0.5 pl-4 text-[11px] text-muted-foreground">Full Stack · MERN · Next.js</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* ── Mobile highlights ── */}
          <motion.div variants={fadeUp} className="mt-10 lg:hidden">
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {highlights.map(({ label, description }) => (
                <div key={label} className="rounded-xl border border-border/60 bg-card/50 p-4 backdrop-blur-sm">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary" aria-hidden="true" />
                    <span className="text-sm font-semibold">{label}</span>
                  </div>
                  <p className="mt-1 pl-6 text-xs text-muted-foreground">{description}</p>
                </div>
              ))}
            </div>
          </motion.div>

        </motion.div>

        {/* ── Scroll indicator ── */}
        {!shouldReduceMotion && (
          <motion.a
            href="#about"
            aria-label="Scroll to About section"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 0.4 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-muted-foreground/40 hover:text-muted-foreground transition-colors"
          >
            <motion.div animate={{ y: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}>
              <ChevronDown className="h-5 w-5" aria-hidden="true" />
            </motion.div>
          </motion.a>
        )}
      </div>
    </section>
  );
};

export default Hero;
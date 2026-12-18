import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Pause,
  Play,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { HERO_SKILLS, HERO_SOCIALS, RESUME_ASSET } from "@/data/hero";

const triggerPdfDownload = async (url: string, filename: string) => {
  try {
    const response = await fetch(url, { cache: "no-store" });
    if (!response.ok) throw new Error("Asset fetch failed");

    const blob = await response.blob();
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = objectUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(objectUrl);
  } catch {
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    link.remove();
  }
};

const StackShowcase = () => {
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion || isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SKILLS.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [shouldReduceMotion, isPaused]);

  const activeSkill = HERO_SKILLS[activeIndex];
  const ActiveIcon = activeSkill.icon;

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative flex flex-col items-center"
    >
      <div className="relative h-[360px] w-[360px] sm:h-[400px] sm:w-[400px]">
        {/* Ambient Halo */}
        <div
          aria-hidden="true"
          className="absolute inset-4 rounded-full bg-gradient-to-tr from-primary/15 via-transparent to-primary-glow/15 blur-2xl"
        />

        {/* Orbit Track */}
        <div
          aria-hidden="true"
          className="absolute inset-3 rounded-full border border-border/70"
        />
        <div
          aria-hidden="true"
          className="absolute inset-[19%] rounded-full border border-dashed border-primary/25"
        />

        {/* Orbiting Skill Nodes */}
        {HERO_SKILLS.map((skill, index) => {
          const Icon = skill.icon;
          const angle = (index / HERO_SKILLS.length) * 2 * Math.PI - Math.PI / 2;
          const radius = 172;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;
          const isActive = index === activeIndex;

          return (
            <button
              key={skill.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Inspect ${skill.name}`}
              aria-pressed={isActive}
              style={{ transform: `translate(${x}px, ${y}px)` }}
              className={`group absolute left-1/2 top-1/2 -ml-6 -mt-6 grid h-12 w-12 place-items-center rounded-2xl border backdrop-blur-md transition-all duration-300 ${
                isActive
                  ? "z-20 scale-110 border-primary bg-card shadow-lg ring-4 ring-primary/15"
                  : "z-10 border-border/70 bg-card/80 text-muted-foreground hover:scale-105 hover:border-primary/40 hover:text-foreground"
              }`}
            >
              <Icon
                className={`h-5 w-5 ${isActive ? skill.accent : ""}`}
                aria-hidden="true"
              />
            </button>
          );
        })}

        {/* Center Inspector */}
        <div className="absolute inset-[24%] flex flex-col items-center justify-center rounded-full border border-border/80 bg-card/90 p-6 text-center shadow-xl backdrop-blur-xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSkill.id}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -8 }}
              transition={{ duration: 0.25 }}
              className="flex flex-col items-center"
            >
              <span className="rounded-full border border-primary/20 bg-primary/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-primary">
                {activeSkill.role}
              </span>
              <div className="mt-3 grid h-12 w-12 place-items-center rounded-2xl border border-border/70 bg-background/80">
                <ActiveIcon
                  className={`h-6 w-6 ${activeSkill.accent}`}
                  aria-hidden="true"
                />
              </div>
              <p className="mt-3 text-lg font-bold tracking-tight text-foreground">
                {activeSkill.name}
              </p>
              <p className="mt-1 max-w-[165px] text-xs leading-relaxed text-muted-foreground">
                {activeSkill.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Controls */}
      <div className="mt-4 flex items-center gap-3 text-xs text-muted-foreground">
        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-card/70 px-3 py-1 font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary"
        >
          {isPaused ? (
            <>
              <Play className="h-3 w-3" aria-hidden="true" />
              Resume
            </>
          ) : (
            <>
              <Pause className="h-3 w-3" aria-hidden="true" />
              Pause
            </>
          )}
        </button>
        <span className="font-mono text-[11px]">
          {String(activeIndex + 1).padStart(2, "0")} /{" "}
          {String(HERO_SKILLS.length).padStart(2, "0")}
        </span>
      </div>

      {/* Real-world usage */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSkill.id}
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="mt-4 w-full max-w-[360px] rounded-xl border border-border/70 bg-card/75 p-3.5 shadow-sm backdrop-blur-sm"
        >
          <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            Used in production
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {activeSkill.usedIn.map((project) => (
              <span
                key={project}
                className="rounded-full border border-primary/20 bg-primary/10 px-2.5 py-0.5 text-[11px] font-medium text-primary"
              >
                {project}
              </span>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

const Hero = () => {
  const shouldReduceMotion = useReducedMotion();
  const [downloading, setDownloading] = useState(false);

  const handleDownload = async () => {
    setDownloading(true);
    await triggerPdfDownload(RESUME_ASSET.pdfUrl, RESUME_ASSET.pdfFilename);
    setDownloading(false);
  };

  const socialIcons = {
    GitHub: Github,
    LinkedIn: Linkedin,
    Email: Mail,
  } as const;

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-center overflow-hidden pt-24 pb-14 lg:pt-24 lg:pb-16"
    >
      {/* Subtle Ambient Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -left-24 top-1/4 h-80 w-80 rounded-full bg-primary/[0.07] blur-3xl" />
        <div className="absolute -right-24 bottom-1/4 h-96 w-96 rounded-full bg-primary-glow/[0.06] blur-3xl" />
      </div>

      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <div className="mb-5 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                Open to Frontend &amp; Full Stack roles
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-card/70 px-3 py-1.5 font-mono text-[11px] text-muted-foreground">
                <MapPin className="h-3 w-3 text-primary" aria-hidden="true" />
                Noida · Delhi NCR · Gurgaon · Remote
              </span>
            </div>

            <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-primary">
              Frontend &amp; Full Stack Developer · 2+ Years Experience
            </p>

            <h1 className="mt-3 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-[3.75rem] lg:leading-[1.06]">
              MD GUL{" "}
              <span className="bg-gradient-to-r from-primary via-primary-glow to-primary bg-clip-text text-transparent">
                MOAJJAM FAIZY
              </span>
            </h1>

            <p className="mt-4 text-lg font-medium text-foreground/90 sm:text-xl">
              Building scalable, high-performance web applications with React.js,
              Next.js, TypeScript &amp; Node.js.
            </p>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Full Stack MERN &amp; Next.js engineer shipping multi-tenant SaaS
              ERPs, diagnostic lab platforms, and e-commerce systems—from schema
              design and REST APIs to production deployment.
            </p>

            {/* Primary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button asChild size="lg" className="rounded-full px-6">
                <a href="#projects">
                  View Projects
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </a>
              </Button>

              <Button
                type="button"
                size="lg"
                variant="outline"
                disabled={downloading}
                onClick={handleDownload}
                className="rounded-full border-border/80 bg-card/70 px-5 hover:border-primary/40"
              >
                <Download className="mr-2 h-4 w-4 text-primary" aria-hidden="true" />
                {downloading ? "Downloading..." : "Download Resume"}
              </Button>

              <Button
                asChild
                size="lg"
                variant="ghost"
                className="rounded-full border border-border/70 px-5 text-muted-foreground hover:text-foreground"
              >
                <a href="#contact">Let&apos;s Talk</a>
              </Button>
            </div>

            {/* Social Links */}
            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              {HERO_SOCIALS.map((social) => {
                const Icon = socialIcons[social.label];
                const isExternal = social.href.startsWith("http");

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className="inline-flex items-center gap-2 rounded-lg border border-border/70 bg-card/60 px-3.5 py-2 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                  >
                    <Icon className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                    {social.label}
                  </a>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column — Desktop Interactive Skill Circle */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="hidden lg:col-span-5 lg:flex lg:justify-center"
          >
            <StackShowcase />
          </motion.div>
        </div>

        {/* Mobile Compact Stack Strip */}
        <div className="mt-10 grid grid-cols-4 gap-2 lg:hidden">
          {HERO_SKILLS.map((skill) => {
            const Icon = skill.icon;
            return (
              <div
                key={skill.id}
                className="flex flex-col items-center gap-1 rounded-xl border border-border/70 bg-card/60 p-2.5 text-center"
              >
                <Icon className={`h-4 w-4 ${skill.accent}`} aria-hidden="true" />
                <span className="text-[10px] font-medium text-foreground">
                  {skill.name}
                </span>
              </div>
            );
          })}
        </div>

        {/* Scroll Cue */}
        {!shouldReduceMotion && (
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="mx-auto mt-10 flex w-fit flex-col items-center text-muted-foreground/60 transition-colors hover:text-foreground"
          >
            <ChevronDown className="h-5 w-5 animate-bounce" aria-hidden="true" />
          </a>
        )}
      </div>
    </section>
  );
};

export default Hero;

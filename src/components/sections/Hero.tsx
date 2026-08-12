// import { motion, useReducedMotion } from "framer-motion";
// import { ArrowRight, CheckCircle2, ChevronDown, Download, Github, Linkedin, Mail, Sparkles } from "lucide-react";
// import { Button } from "@/components/ui/button";

// // ── Variants ──────────────────────────────────────────────────────────────────
// const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };
// const fadeIn  = { hidden: { opacity: 0 },        visible: { opacity: 1 } };

// // ── Data ──────────────────────────────────────────────────────────────────────
// const highlights = [
//   { label: "2+ Years",   description: "Professional Experience" },
//   { label: "MERN + Next",  description: "Primary Stack"           },
//   { label: "Production",   description: "Web Applications"        },
// ];

// const technologies = ["React.js", "Next.js", "TypeScript", "Node.js", "Express.js", "MongoDB", "MySQL"];

// const expertise = [
//   "Frontend Development",
//   "Backend & REST API Development",
//   "Database Design & Optimization",
//   "Authentication & RBAC",
//   "Real-time Applications",
//   "SaaS Application Development",
// ];

// const socials = [
//   { icon: Github,   href: "https://github.com/mdfaizy",            label: "GitHub"   },
//   { icon: Linkedin, href: "https://linkedin.com/in/mdgmfaizy", label: "LinkedIn" },
//   { icon: Mail,     href: "mailto:mdgmfaizy@gmail.com",            label: "Email"    },
// ];

// // ── Component ─────────────────────────────────────────────────────────────────
// const Hero = () => {
//   const shouldReduceMotion = useReducedMotion();

//   const container = {
//     hidden: {},
//     visible: {
//       transition: shouldReduceMotion ? {} : { staggerChildren: 0.08, delayChildren: 0.1 },
//     },
//   };

//   const t = (delay = 0) => ({
//     duration: shouldReduceMotion ? 0 : 0.55,
//     delay: shouldReduceMotion ? 0 : delay,
//   });

//   return (
//     <section
//       id="home"
//       aria-label="Introduction"
//       className="relative min-h-[calc(100vh-4rem)] overflow-hidden"
//     >
//       {/* ── Background ── */}
//       <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
//         {!shouldReduceMotion && (
//           <>
//             <div className="absolute -left-32 top-1/4 h-80 w-80 rounded-full bg-primary/10 blur-3xl animate-float" />
//             <div className="absolute -right-32 bottom-1/4 h-96 w-96 rounded-full bg-primary-glow/10 blur-3xl animate-float" style={{ animationDelay: "2s" }} />
//           </>
//         )}
//         <div className="absolute left-1/2 top-1/2 h-[35rem] w-[35rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-3xl" />
//         {/* Dot grid — more refined than line grid */}
//         <div className="absolute inset-0 bg-[radial-gradient(hsl(var(--border)/0.5)_1px,transparent_1px)] bg-[size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]" />
//       </div>

//       <div className="container relative mx-auto flex min-h-[calc(100vh-4rem)] flex-col justify-center px-4 py-20 sm:py-24 lg:py-28">
//         <motion.div initial="hidden" animate="visible" variants={container} className="w-full">

//           <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-20">

//             {/* ── LEFT ── */}
//             <div className="max-w-3xl">

//               {/* Availability badge */}
//               <motion.div variants={fadeUp} className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-xs font-medium text-muted-foreground backdrop-blur-sm">
//                 <span className="relative flex h-2 w-2 shrink-0">
//                   <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
//                   <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
//                 </span>
//                 Open to Full Stack Developer Opportunities
//               </motion.div>

//               {/* Mono intro */}
//               <motion.p variants={fadeUp} className="mb-2 font-mono text-sm font-medium tracking-widest text-primary">
//                 HELLO, I'M
//               </motion.p>

//               {/* Name */}
//               <motion.h1 variants={fadeUp} className="text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl lg:text-[5rem] lg:leading-[1.03]">
//                 MD GUL
//                 <br />
//                 <span className="relative inline-block bg-gradient-to-r from-primary via-primary-glow to-primary bg-clip-text text-transparent">
//                   MOAJJAM FAIZY
//                   <span aria-hidden="true" className="absolute -bottom-1.5 left-0 h-0.5 w-full rounded-full bg-gradient-to-r from-primary/40 via-primary to-primary/40 blur-[2px]" />
//                 </span>
//               </motion.h1>

//               {/* Role */}
//               <motion.div variants={fadeUp} className="mt-5 flex flex-wrap items-center gap-3">
//                 <h2 className="text-xl font-semibold sm:text-2xl">Full Stack Developer</h2>
//                 <span className="h-4 w-px bg-border" aria-hidden="true" />
//                 <p className="text-base text-muted-foreground">MERN · Next.js · TypeScript</p>
//               </motion.div>

//               {/* Value prop — trimmed: no repeated "scalable, production-ready" */}
//               <motion.p variants={fadeUp} className="mt-5 max-w-xl text-base leading-7 text-muted-foreground">
//                 I build{" "}
//                 <span className="font-medium text-foreground">scalable, responsive, production-ready web applications</span>{" "}
//                 with a focus on clean architecture, performance, and reliable user experiences.
//               </motion.p>

//               {/* Tech pills */}
//               <motion.div variants={fadeUp} className="mt-6 flex flex-wrap gap-2">
//                 {technologies.map((tech) => (
//                   <span
//                     key={tech}
//                     className="rounded-md border border-border/60 bg-card/60 px-3 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur-sm transition-colors hover:border-primary/30 hover:text-foreground"
//                   >
//                     {tech}
//                   </span>
//                 ))}
//               </motion.div>

//               {/* CTAs */}
//               <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center gap-3">
//                 <Button asChild size="lg" className="group relative overflow-hidden bg-gradient-primary text-primary-foreground shadow-elegant transition-all hover:shadow-glow">
//                   <a href="#projects">
//                     <span className="relative z-10 flex items-center gap-2">
//                       View Projects
//                       <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
//                     </span>
//                     {/* Diagonal shine sweep */}
//                     <span aria-hidden="true" className="absolute inset-0 -translate-x-full skew-x-12 bg-white/15 transition-transform duration-500 group-hover:translate-x-full" />
//                   </a>
//                 </Button>

//                 <Button asChild size="lg" variant="outline" className="border-border/70 bg-background/40 backdrop-blur-sm transition-all hover:border-primary/40 hover:bg-primary/5">
//                   <a href="/" download="Md_Gul_Moajjam_Faizy_Resume.pdf">
//                     <Download className="mr-2 h-4 w-4" aria-hidden="true" />
//                     Download Resume
//                   </a>
//                 </Button>
//               </motion.div>

//               {/* Socials */}
//               <motion.div variants={fadeIn} className="mt-8 flex items-center gap-3">
//                 <span className="text-xs text-muted-foreground">Connect</span>
//                 <div className="h-px w-6 bg-border" aria-hidden="true" />
//                 {socials.map(({ icon: Icon, href, label }) => (
//                   <a
//                     key={label}
//                     href={href}
//                     aria-label={label}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="grid h-9 w-9 place-items-center rounded-lg border border-border/60 bg-card/50 text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:bg-primary/5 hover:text-primary"
//                   >
//                     <Icon className="h-4 w-4" aria-hidden="true" />
//                   </a>
//                 ))}
//               </motion.div>
//             </div>

//             {/* ── RIGHT — Recruiter card (desktop only) ── */}
//             <motion.div
//               initial={{ opacity: 0, x: 30 }}
//               animate={{ opacity: 1, x: 0 }}
//               transition={t(0.3)}
//               className="hidden lg:block"
//             >
//               <div className="relative">
//                 {/* Decorative shapes */}
//                 <div aria-hidden="true" className="absolute -bottom-4 -left-4 -z-10 h-24 w-24 rounded-2xl border border-primary/10 bg-primary/5" />
//                 <div aria-hidden="true" className="absolute -right-3 -top-3 -z-10 h-16 w-16 rounded-full border border-primary/10 bg-primary/5" />

//                 {/* Card */}
//                 <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-card/60 p-6 shadow-elegant backdrop-blur-xl">
//                   <div aria-hidden="true" className="absolute right-0 top-0 h-40 w-40 rounded-full bg-primary/10 blur-3xl" />

//                   <div className="relative space-y-5">
//                     {/* Header */}
//                     <div className="flex items-center justify-between">
//                       <div>
//                         <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">Developer Profile</p>
//                         <h3 className="mt-1 text-lg font-semibold">Recruiter Snapshot</h3>
//                       </div>
//                       <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">
//                         <Sparkles className="h-5 w-5" aria-hidden="true" />
//                       </div>
//                     </div>

//                     {/* Highlights */}
//                     <div className="space-y-2.5">
//                       {highlights.map(({ label, description }) => (
//                         <div key={label} className="flex items-center gap-3 rounded-xl border border-border/50 bg-background/40 px-3 py-2.5">
//                           <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-primary/10">
//                             <CheckCircle2 className="h-4 w-4 text-primary" aria-hidden="true" />
//                           </div>
//                           <div>
//                             <p className="text-sm font-semibold">{label}</p>
//                             <p className="text-xs text-muted-foreground">{description}</p>
//                           </div>
//                         </div>
//                       ))}
//                     </div>

//                     <div className="h-px bg-border/60" aria-hidden="true" />

//                     {/* Expertise */}
//                     <div>
//                       <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-primary">Core Expertise</p>
//                       <ul className="space-y-1.5">
//                         {expertise.map((item) => (
//                           <li key={item} className="flex items-center gap-2 text-xs text-muted-foreground">
//                             <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
//                             {item}
//                           </li>
//                         ))}
//                       </ul>
//                     </div>

//                     {/* Availability footer */}
//                     <div className="rounded-xl border border-green-500/15 bg-green-500/5 p-3">
//                       <div className="flex items-center gap-2">
//                         <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-green-500" aria-hidden="true" />
//                         <span className="text-xs font-medium">Currently open to opportunities</span>
//                       </div>
//                       <p className="mt-0.5 pl-4 text-[11px] text-muted-foreground">Full Stack · MERN · Next.js</p>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </motion.div>
//           </div>

//           {/* ── Mobile highlights ── */}
//           <motion.div variants={fadeUp} className="mt-10 lg:hidden">
//             <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
//               {highlights.map(({ label, description }) => (
//                 <div key={label} className="rounded-xl border border-border/60 bg-card/50 p-4 backdrop-blur-sm">
//                   <div className="flex items-center gap-2">
//                     <CheckCircle2 className="h-4 w-4 text-primary" aria-hidden="true" />
//                     <span className="text-sm font-semibold">{label}</span>
//                   </div>
//                   <p className="mt-1 pl-6 text-xs text-muted-foreground">{description}</p>
//                 </div>
//               ))}
//             </div>
//           </motion.div>

//         </motion.div>

//         {/* ── Scroll indicator ── */}
//         {!shouldReduceMotion && (
//           <motion.a
//             href="#about"
//             aria-label="Scroll to About section"
//             initial={{ opacity: 0, y: -6 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 1.6, duration: 0.4 }}
//             className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-muted-foreground/40 hover:text-muted-foreground transition-colors"
//           >
//             <motion.div animate={{ y: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}>
//               <ChevronDown className="h-5 w-5" aria-hidden="true" />
//             </motion.div>
//           </motion.a>
//         )}
//       </div>
//     </section>
//   );
// };

// export default Hero;


import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { 
  ArrowRight, 
  CheckCircle2, 
  ChevronDown, 
  Download, 
  Github, 
  Linkedin, 
  Mail, 
  Sparkles,
  Code2,
  Server,
  Database,
  Cloud,
  Shield,
  Zap,
  Users,
  Briefcase,
  Award,
  Star,
  Globe,
  Layout,
  Smartphone,
  Figma,
  Terminal,
  Braces,
  GitBranch
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect, useCallback, useRef } from "react";

// ── Variants ──────────────────────────────────────────────────────────────────
const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };
const fadeIn = { hidden: { opacity: 0 }, visible: { opacity: 1 } };

// ── Skills Data with real-world relevance ────────────────────────────────────
const skillsData = [
  { 
    name: "React.js", 
    icon: Code2, 
    color: "#61DAFB",
    level: 100,
    description: "Component architecture, Hooks, State Management"
  },
  { 
    name: "Next.js", 
    icon: Layout, 
    color: "#000000",
    level: 100,
    description: "SSR, SSG, ISR, App Router"
  },
  { 
    name: "TypeScript", 
    icon: Braces, 
    color: "#3178C6",
    level: 100,
    description: "Type safety, Generics, Advanced types"
  },
  { 
    name: "Node.js", 
    icon: Server, 
    color: "#339933",
    level: 100,
    description: "REST APIs, Microservices, Authentication"
  },
  { 
    name: "MongoDB", 
    icon: Database, 
    color: "#47A248",
    level: 100,
    description: "Schema design, Aggregation, Indexing"
  },
  { 
    name: "MySQL", 
    icon: Database, 
    color: "#4479A1",
    level: 100,
    description: "Complex queries, Optimization, Normalization"
  },
  { 
    name: "AWS", 
    icon: Cloud, 
    color: "#FF9900",
    level: 100,
    description: "EC2, S3, Lambda, CloudFront"
  },
  { 
    name: "Git", 
    icon: GitBranch, 
    color: "#F05032",
    level: 100,
    description: "Branching strategies, CI/CD, Collaboration"
  },
];

// ── Real-World Skills Circle Component ──────────────────────────────────────
const SkillsCircle = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const [rotation, setRotation] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const circleRef = useRef<HTMLDivElement>(null);

  // Auto-rotate skills
  useEffect(() => {
    if (shouldReduceMotion || isHovering) return;
    
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % skillsData.length);
      setRotation((prev) => prev + (360 / skillsData.length));
    }, 3500);
    
    return () => clearInterval(interval);
  }, [shouldReduceMotion, isHovering]);

  // Handle mouse wheel on circle
  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault();
    const direction = e.deltaY > 0 ? 1 : -1;
    setActiveIndex((prev) => {
      const next = (prev + direction + skillsData.length) % skillsData.length;
      return next;
    });
    setRotation((prev) => prev + direction * (360 / skillsData.length));
  }, []);

  const activeSkill = skillsData[activeIndex];

  return (
    <div 
      ref={circleRef}
      className="relative flex flex-col items-center"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {/* Main Circle Container */}
      <div className="relative h-[380px] w-[380px] lg:h-[440px] lg:w-[440px]">
        
        {/* Outer Glow Ring */}
        <div className="absolute inset-[-8%] rounded-full bg-gradient-to-r from-primary/20 via-primary-glow/30 to-primary/20 blur-2xl animate-pulse" />

        {/* Main Rotating Ring */}
        <motion.div
          className="absolute inset-0 rounded-full border-[3px] border-primary/20"
          animate={{ rotate: rotation }}
          transition={{ duration: 1, ease: "easeInOut" }}
        >
          {/* Ring segments with dots */}
          {skillsData.map((_, index) => {
            const angle = (index / skillsData.length) * 360 - 90;
            const radius = 180;
            const x = Math.cos((angle * Math.PI) / 180) * radius;
            const y = Math.sin((angle * Math.PI) / 180) * radius;

            return (
              <div
                key={index}
                className="absolute"
                style={{
                  top: "50%",
                  left: "50%",
                  transform: `translate(${x}px, ${y}px) translate(-50%, -50%)`,
                }}
              >
                <div className={`h-3 w-3 rounded-full transition-all duration-500 ${
                  index === activeIndex 
                    ? 'bg-primary shadow-lg shadow-primary/50 scale-150' 
                    : 'bg-primary/30'
                }`} />
              </div>
            );
          })}
        </motion.div>

        {/* Inner Gradient Ring */}
        <motion.div
          className="absolute inset-[8%] rounded-full bg-gradient-to-br from-primary/5 via-background to-primary/5"
          animate={{ rotate: -rotation }}
          transition={{ duration: 1, ease: "easeInOut" }}
        />

        {/* Skill Icons on Circle */}
        {skillsData.map((skill, index) => {
          const angle = (index / skillsData.length) * 360 - 90;
          const radius = 155;
          const x = Math.cos((angle * Math.PI) / 180) * radius;
          const y = Math.sin((angle * Math.PI) / 180) * radius;
          const isActive = index === activeIndex;

          return (
            <motion.button
              key={skill.name}
              className="absolute group"
              style={{
                top: "50%",
                left: "50%",
                transform: `translate(${x}px, ${y}px) translate(-50%, -50%)`,
              }}
              onClick={() => {
                setActiveIndex(index);
                setRotation((prev) => prev + (360 / skillsData.length));
              }}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className={`relative transition-all duration-500 ${
                isActive 
                  ? 'scale-110' 
                  : 'opacity-60 hover:opacity-100'
              }`}>
                {/* Icon Background with Glow */}
                <div className={`rounded-xl p-2.5 backdrop-blur-sm border transition-all duration-300 ${
                  isActive
                    ? 'bg-primary/20 border-primary/40 shadow-lg shadow-primary/20'
                    : 'bg-background/60 border-border/30 hover:border-primary/20'
                }`}>
                  <skill.icon 
                    className="h-5 w-5 lg:h-6 lg:w-6" 
                    style={{ color: skill.color }}
                  />
                </div>

                {/* Active Indicator Line */}
                {isActive && (
                  <motion.div
                    layoutId="activeLine"
                    className="absolute -bottom-1 left-1/2 h-0.5 w-6 -translate-x-1/2 rounded-full bg-primary"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                )}
              </div>
            </motion.button>
          );
        })}

        {/* Center Content - Active Skill Display */}
        <div className="absolute inset-[25%] rounded-full bg-gradient-to-br from-background via-background/95 to-background border-2 border-primary/20 shadow-2xl shadow-primary/10">
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, scale: 0.8, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: -10 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col items-center"
              >
                {/* Skill Icon */}
                <div className="rounded-2xl bg-primary/10 p-3">
                  <activeSkill.icon 
                    className="h-8 w-8 lg:h-10 lg:w-10" 
                    style={{ color: activeSkill.color }}
                  />
                </div>

                {/* Skill Name */}
                <h3 className="mt-3 text-lg font-bold lg:text-xl">
                  {activeSkill.name}
                </h3>

                {/* Skill Level Bar */}
                <div className="mt-2 w-full max-w-[120px]">
                  <div className="h-1.5 w-full rounded-full bg-border">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-primary to-primary-glow"
                      initial={{ width: 0 }}
                      animate={{ width: `${activeSkill.level}%` }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    />
                  </div>
                  <span className="mt-1 text-[10px] font-medium text-muted-foreground">
                    {activeSkill.level}% Proficiency
                  </span>
                </div>

                {/* Description */}
                <p className="mt-2 text-[10px] leading-tight text-muted-foreground lg:text-xs">
                  {activeSkill.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Rotating Ring Label */}
        <motion.div
          className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-primary/10 px-4 py-1.5 text-[10px] font-medium text-muted-foreground backdrop-blur-sm border border-primary/10"
          animate={{ opacity: isHovering ? 0 : 1 }}
          transition={{ duration: 0.3 }}
        >
          ⚡ Hover to pause · Click skills · Scroll to navigate
        </motion.div>
      </div>
    </div>
  );
};

// ── Main Hero Component ──────────────────────────────────────────────────────
const Hero = () => {
  const shouldReduceMotion = useReducedMotion();

  const container = {
    hidden: {},
    visible: {
      transition: shouldReduceMotion ? {} : { staggerChildren: 0.08, delayChildren: 0.1 },
    },
  };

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
        <div className="absolute inset-0 bg-[radial-gradient(hsl(var(--border)/0.5)_1px,transparent_1px)] bg-[size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]" />
      </div>

      <div className="container relative mx-auto flex min-h-[calc(100vh-4rem)] flex-col justify-center px-4 py-12 sm:py-16 lg:py-20">
        <motion.div initial="hidden" animate="visible" variants={container} className="w-full">

          <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">

            {/* ── LEFT ── */}
            <div className="max-w-3xl">

              {/* Availability badge */}
              <motion.div variants={fadeUp} className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-xs font-medium text-muted-foreground backdrop-blur-sm">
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
              <motion.h1 variants={fadeUp} className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-[4.5rem] lg:leading-[1.03]">
                MD GUL
                <br />
                <span className="relative inline-block bg-gradient-to-r from-primary via-primary-glow to-primary bg-clip-text text-transparent">
                  MOAJJAM FAIZY
                  <span aria-hidden="true" className="absolute -bottom-1.5 left-0 h-0.5 w-full rounded-full bg-gradient-to-r from-primary/40 via-primary to-primary/40 blur-[2px]" />
                </span>
              </motion.h1>

              {/* Role */}
              <motion.div variants={fadeUp} className="mt-4 flex flex-wrap items-center gap-3">
                <h2 className="text-xl font-semibold sm:text-2xl">Full Stack Developer</h2>
                <span className="h-4 w-px bg-border" aria-hidden="true" />
                <p className="text-base text-muted-foreground">MERN · Next.js · TypeScript</p>
              </motion.div>

              {/* Value prop */}
              <motion.p variants={fadeUp} className="mt-4 max-w-xl text-base leading-7 text-muted-foreground">
                I build{" "}
                <span className="font-medium text-foreground">scalable, responsive, production-ready web applications</span>{" "}
                with a focus on clean architecture, performance, and reliable user experiences.
              </motion.p>

              {/* CTAs */}
              <motion.div variants={fadeUp} className="mt-6 flex flex-wrap items-center gap-3">
                <Button asChild size="lg" className="group relative overflow-hidden bg-gradient-primary text-primary-foreground shadow-elegant transition-all hover:shadow-glow">
                  <a href="#projects">
                    <span className="relative z-10 flex items-center gap-2">
                      View Projects
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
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
              <motion.div variants={fadeIn} className="mt-6 flex items-center gap-3">
                <span className="text-xs text-muted-foreground">Connect</span>
                <div className="h-px w-6 bg-border" aria-hidden="true" />
                {[
                  { icon: Github, href: "https://github.com/mdfaizy", label: "GitHub" },
                  { icon: Linkedin, href: "https://linkedin.com/in/mdgmfaizy", label: "LinkedIn" },
                  { icon: Mail, href: "mailto:mdgmfaizy@gmail.com", label: "Email" },
                ].map(({ icon: Icon, href, label }) => (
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

            {/* ── RIGHT — Skills Circle ── */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="hidden lg:flex lg:justify-center"
            >
              <SkillsCircle />
            </motion.div>
          </div>

          {/* ── Mobile Skills Showcase ── */}
          <motion.div variants={fadeUp} className="mt-10 lg:hidden">
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {skillsData.slice(0, 8).map((skill) => {
                const Icon = skill.icon;
                return (
                  <div 
                    key={skill.name} 
                    className="flex flex-col items-center gap-1.5 rounded-xl border border-border/60 bg-card/50 p-3 backdrop-blur-sm"
                  >
                    <Icon className="h-5 w-5" style={{ color: skill.color }} />
                    <span className="text-[10px] font-medium text-foreground">{skill.name}</span>
                  </div>
                );
              })}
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
            className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-muted-foreground/40 hover:text-muted-foreground transition-colors"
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
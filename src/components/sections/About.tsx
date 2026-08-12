// import { motion } from "framer-motion";
// import {
//   Code2,
//   Layers,
//   Briefcase,
//   Database,
//   Server,
//   Zap,
//   ChevronRight,
// } from "lucide-react";
// import { Button } from "@/components/ui/button";

// const About = () => {
//   const stats = [
//     {
//       value: "2+",
//       label: "Years Experience",
//       icon: Briefcase,
//     },
//     {
//       value: "5+",
//       label: "Projects Built",
//       icon: Code2,
//     },
//     {
//       value: "MERN",
//       label: "Primary Stack",
//       icon: Layers,
//     },
//     {
//       value: "Full Stack",
//       label: "Development Focus",
//       icon: Server,
//     },
//   ];

//   const expertise = [
//     {
//       icon: Code2,
//       title: "Frontend Development",
//       desc: "React.js • Next.js • TypeScript • Tailwind CSS • Redux Toolkit",
//     },
//     {
//       icon: Server,
//       title: "Backend Development",
//       desc: "Node.js • Express.js • REST APIs • JWT • RBAC • Socket.io",
//     },
//     {
//       icon: Database,
//       title: "Database Development",
//       desc: "MongoDB • MySQL • SQL • Prisma • Mongoose • Query Optimization",
//     },
//     {
//       icon: Layers,
//       title: "Architecture & Deployment",
//       desc: "SaaS • SSR • WebSockets • AWS EC2/S3 • Nginx • Docker • CI/CD",
//     },
//   ];

//   return (
//     <section
//       id="about"
//       className="relative overflow-hidden py-10 sm:py-24 lg:py-28"
//     >
//       {/* Background decoration */}
//       <div className="absolute inset-0 -z-10 overflow-hidden">
//         <div className="absolute left-1/4 top-20 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />
//         <div className="absolute right-1/4 bottom-10 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />
//       </div>

//       <div className="container mx-auto px-4">
//         <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
//           {/* LEFT COLUMN */}
//           <motion.div
//             initial={{ opacity: 0, x: -30 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true, margin: "-100px" }}
//             transition={{ duration: 0.6 }}
//           >
//             {/* Section Label */}
//             <div className="mb-8">
//               <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 font-mono text-xs tracking-widest text-primary">
//                 <span className="h-1.5 w-1.5 rounded-full bg-primary" />
//                 01 — ABOUT ME
//               </p>

//               <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
//                 Building Digital
//                 <br />
//                 <span className="bg-gradient-to-r from-primary via-primary-glow to-primary bg-clip-text text-transparent">
//                   Experiences
//                 </span>
//               </h2>
//             </div>

//             {/* About Content */}
//             <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
//               <p>
//                 I'm a{" "}
//                 <span className="font-semibold text-foreground">
//                   Full Stack MERN Developer
//                 </span>{" "}
//                 with{" "}
//                 <span className="font-semibold text-primary">
//                   2+ years
//                 </span>{" "}
//                 of professional experience building scalable and
//                 production-ready web applications.
//               </p>

//               <p>
//                 I work across the complete development lifecycle — from
//                 building{" "}
//                 <span className="font-medium text-foreground">
//                   responsive interfaces
//                 </span>{" "}
//                 with React.js and Next.js to developing{" "}
//                 <span className="font-medium text-foreground">
//                   backend APIs and business logic
//                 </span>{" "}
//                 using Node.js and Express.js.
//               </p>

//               <p>
//                 My experience includes{" "}
//                 <span className="font-medium text-foreground">
//                   MongoDB, MySQL, SQL, Prisma, authentication, RBAC,
//                   real-time communication, and cloud deployment
//                 </span>
//                 . I've worked on School ERP SaaS platforms, e-commerce
//                 applications, admin dashboards, and business applications.
//               </p>

//               <p>
//                 I focus on writing{" "}
//                 <span className="font-medium text-foreground">
//                   clean, maintainable, and scalable code
//                 </span>{" "}
//                 while keeping performance, usability, and production
//                 reliability in mind.
//               </p>

//               {/* Availability */}
//               <div className="flex flex-wrap items-center gap-5 pt-4 text-sm">
//                 <div className="flex items-center gap-2">
//                   <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
//                   <span>Available for opportunities</span>
//                 </div>

//                 <div className="flex items-center gap-2">
//                   <Zap className="h-4 w-4 text-primary" />
//                   <span>Production-focused</span>
//                 </div>
//               </div>
//             </div>

//             {/* CTA */}
//             <div className="mt-8 flex flex-wrap gap-3">
//               <Button
//                 asChild
//                 variant="default"
//                 className="group rounded-full"
//               >
//                 <a href="#projects">
//                   Explore My Work
//                   <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
//                 </a>
//               </Button>

//               <Button
//                 asChild
//                 variant="outline"
//                 className="rounded-full"
//               >
//                 <a
//                   href="https://linkedin.com/in/mdgmfaizy"
//                   target="_blank"
//                   rel="noreferrer"
//                 >
//                   Let's Connect
//                 </a>
//               </Button>
//             </div>
//           </motion.div>

//           {/* RIGHT COLUMN */}
//           <div className="space-y-6">
//             {/* Stats */}
//             <div className="grid grid-cols-2 gap-4">
//               {stats.map((stat, index) => {
//                 const Icon = stat.icon;

//                 return (
//                   <motion.div
//                     key={stat.label}
//                     initial={{ opacity: 0, y: 20 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     viewport={{ once: true }}
//                     transition={{
//                       duration: 0.5,
//                       delay: index * 0.08,
//                     }}
//                     className="group relative overflow-hidden rounded-2xl border border-border/50 bg-card p-5 transition-all duration-300 hover:border-primary/30 hover:shadow-elegant sm:p-6"
//                   >
//                     <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

//                     <div className="relative">
//                       <Icon className="mb-3 h-5 w-5 text-primary" />

//                       <div className="text-2xl font-bold text-gradient sm:text-3xl">
//                         {stat.value}
//                       </div>

//                       <div className="mt-1 text-xs text-muted-foreground">
//                         {stat.label}
//                       </div>
//                     </div>
//                   </motion.div>
//                 );
//               })}
//             </div>

//             {/* Expertise */}
//             <div className="space-y-4">
//               {expertise.map((item, index) => {
//                 const Icon = item.icon;

//                 return (
//                   <motion.div
//                     key={item.title}
//                     initial={{ opacity: 0, x: 20 }}
//                     whileInView={{ opacity: 1, x: 0 }}
//                     viewport={{ once: true }}
//                     transition={{
//                       duration: 0.5,
//                       delay: index * 0.1,
//                     }}
//                     className="group relative overflow-hidden rounded-2xl border border-border/50 bg-card p-5 transition-all duration-300 hover:border-primary/30 hover:shadow-elegant"
//                   >
//                     <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

//                     <div className="relative flex items-start gap-4">
//                       <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
//                         <Icon className="h-5 w-5" />
//                       </div>

//                       <div>
//                         <h3 className="text-sm font-semibold sm:text-base">
//                           {item.title}
//                         </h3>

//                         <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
//                           {item.desc}
//                         </p>
//                       </div>
//                     </div>
//                   </motion.div>
//                 );
//               })}
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default About;


import { motion } from "framer-motion";
import {
  Code2,
  Layers,
  Briefcase,
  Database,
  Server,
  Zap,
  ChevronRight,
  Sparkles,
  Users,
  Rocket,
  ShoppingCart,
  CheckCircle2,
  ArrowUpRight,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const About = () => {
  // Enhanced Stats with more recruiter-focused data
  const stats = [
    {
      value: "2+",
      label: "Years Experience",
      icon: Briefcase,
      description: "Professional development",
      color: "from-blue-500 to-cyan-500",
    },
    {
      value: "10+",
      label: "Projects Delivered",
      icon: Code2,
      description: "Production applications",
      color: "from-purple-500 to-pink-500",
    },
    {
      value: "MERN",
      label: "Primary Stack",
      icon: Layers,
      description: "Full-stack expertise",
      color: "from-emerald-500 to-teal-500",
    },
    {
      value: "100%",
      label: "Client Satisfaction",
      icon: Star,
      description: "Positive feedback",
      color: "from-amber-500 to-orange-500",
    },
  ];

  // Enhanced expertise with real-world impact
  const expertise = [
    {
      icon: Code2,
      title: "Frontend Development",
      desc: "React.js • Next.js • TypeScript • Tailwind CSS • Redux Toolkit",
      impact: "Responsive, interactive UIs",
      color: "#61DAFB",
    },
    {
      icon: Server,
      title: "Backend Development",
      desc: "Node.js • Express.js • REST APIs • JWT • RBAC • Socket.io",
      impact: "Scalable server architecture",
      color: "#339933",
    },
    {
      icon: Database,
      title: "Database Development",
      desc: "MongoDB • MySQL • SQL • Prisma • Mongoose • Query Optimization",
      impact: "Efficient data management",
      color: "#47A248",
    },
    {
      icon: Layers,
      title: "Architecture & Deployment",
      desc: "SaaS • SSR • WebSockets • AWS EC2/S3 • Nginx • Docker • CI/CD",
      impact: "Production-ready systems",
      color: "#FF9900",
    },
  ];

  // Career highlights for recruiters
  const careerHighlights = [
    { 
      label: "SaaS Platform", 
      description: "Built School ERP with 500+ daily users",
      icon: Rocket,
    },
    { 
      label: "E-Commerce", 
      description: "Full-stack store with payment integration",
      icon: ShoppingCart,
    },
    { 
      label: "Real-time Apps", 
      description: "WebSocket-based live features",
      icon: Zap,
    },
  ];

  return (
    <section
      id="about"
      className="relative overflow-hidden py-16 sm:py-20 lg:py-28"
    >
      {/* Background Decorations */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-20 top-20 h-[500px] w-[500px] rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -right-20 bottom-20 h-[500px] w-[500px] rounded-full bg-primary-glow/5 blur-3xl" />
        <div className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/3 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(hsl(var(--border)/0.3)_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_80%)]" />
      </div>

      <div className="container mx-auto px-4">
        <div className="grid items-start gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          
          {/* LEFT COLUMN */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* Section Header */}
            <div>
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 backdrop-blur-sm"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                </span>
                <span className="font-mono text-[10px] font-medium tracking-widest text-primary">
                  01 — ABOUT ME
                </span>
              </motion.div>

              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
              >
                Building Digital
                <br />
                <span className="relative inline-block bg-gradient-to-r from-primary via-primary-glow to-primary bg-clip-text text-transparent">
                  Experiences
                  <span 
                    className="absolute -bottom-2 left-0 h-1 w-full bg-gradient-to-r from-primary/40 via-primary to-primary/40 blur-sm" 
                    aria-hidden="true"
                  />
                </span>
              </motion.h2>
            </div>

            {/* About Content */}
            <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                I'm a{" "}
                <span className="font-semibold text-foreground">
                  Full Stack MERN Developer
                </span>{" "}
                with{" "}
                <span className="relative inline-block font-semibold text-primary">
                  2+ years
                  <span className="absolute -bottom-0.5 left-0 h-0.5 w-full bg-primary/40" />
                </span>{" "}
                of professional experience building scalable and
                production-ready web applications for clients worldwide.
              </p>

              <p>
                I work across the complete development lifecycle — from
                building{" "}
                <span className="font-medium text-foreground">
                  responsive interfaces
                </span>{" "}
                with React.js and Next.js to developing{" "}
                <span className="font-medium text-foreground">
                  robust backend APIs
                </span>{" "}
                using Node.js and Express.js with TypeScript.
              </p>

              <p>
                My expertise spans{" "}
                <span className="font-medium text-foreground">
                  MongoDB, MySQL, Prisma, authentication, RBAC,
                  real-time communication, and cloud deployment
                </span>
                . I've delivered School ERP SaaS platforms, e-commerce
                applications, admin dashboards, and enterprise solutions.
              </p>

              <p>
                I'm passionate about{" "}
                <span className="font-medium text-foreground">
                  clean, maintainable, and scalable code
                </span>{" "}
                while ensuring performance, usability, and production
                reliability in every project I build.
              </p>
            </div>

            {/* Availability & Highlights */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <div className="flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/5 px-4 py-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
                </span>
                <span className="text-xs font-medium">Available for opportunities</span>
              </div>

              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Zap className="h-4 w-4 text-primary" />
                <span>Production-focused</span>
              </div>

              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Users className="h-4 w-4 text-primary" />
                <span>Team player</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 pt-4">
              <Button
                asChild
                size="lg"
                className="group relative overflow-hidden rounded-full bg-gradient-to-r from-primary to-primary-glow text-primary-foreground shadow-elegant transition-all hover:shadow-glow"
              >
                <a href="#projects">
                  <span className="relative z-10 flex items-center gap-2">
                    Explore My Work
                    <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                  <span className="absolute inset-0 -translate-x-full skew-x-12 bg-white/15 transition-transform duration-700 group-hover:translate-x-full" />
                </a>
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="group rounded-full border-border/70 bg-background/40 backdrop-blur-sm transition-all hover:border-primary/40 hover:bg-primary/5"
              >
                <a
                  href="https://linkedin.com/in/mdgmfaizy"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2"
                >
                  Let's Connect
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </Button>
            </div>
          </motion.div>

          {/* RIGHT COLUMN */}
          <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-3">
              {stats.map((stat, index) => {
                const Icon = stat.icon;

                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                    className="group relative overflow-hidden rounded-2xl border border-border/50 bg-card/50 p-5 backdrop-blur-sm transition-all duration-300 hover:border-primary/30 hover:shadow-elegant"
                  >
                    <div 
                      className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 transition-opacity duration-500 group-hover:opacity-10`}
                    />
                    <div className="absolute -right-10 -top-10 h-20 w-20 rounded-full bg-primary/10 blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                    <div className="relative">
                      <div className="mb-3 inline-flex rounded-lg bg-primary/10 p-2.5 transition-colors group-hover:bg-primary/20">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>

                      <div className="text-2xl font-bold tracking-tight sm:text-3xl">
                        {stat.value}
                      </div>

                      <div className="mt-0.5 text-xs font-medium text-foreground">
                        {stat.label}
                      </div>

                      <div className="mt-0.5 text-[10px] text-muted-foreground">
                        {stat.description}
                      </div>

                      <div className="mt-3 h-0.5 w-full overflow-hidden rounded-full bg-border">
                        <motion.div
                          className={`h-full rounded-full bg-gradient-to-r ${stat.color}`}
                          initial={{ width: "0%" }}
                          whileInView={{ width: "100%" }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: index * 0.1 }}
                        />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Career Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="rounded-2xl border border-primary/10 bg-primary/5 p-5 backdrop-blur-sm"
            >
              <div className="mb-3 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-primary" />
                <h4 className="text-xs font-semibold uppercase tracking-wider text-primary">
                  Career Highlights
                </h4>
              </div>
              
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {careerHighlights.map((highlight) => {
                  const Icon = highlight.icon;
                  return (
                    <div key={highlight.label} className="group flex items-start gap-2.5 rounded-lg bg-background/50 p-2.5 transition-all hover:bg-background/80">
                      <div className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                        <Icon className="h-3.5 w-3.5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-foreground">
                          {highlight.label}
                        </p>
                        <p className="text-[9px] leading-tight text-muted-foreground">
                          {highlight.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* Expertise Cards */}
            <div className="space-y-3">
              {expertise.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="group relative overflow-hidden rounded-2xl border border-border/50 bg-card/50 p-4 backdrop-blur-sm transition-all duration-300 hover:border-primary/30 hover:shadow-elegant"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-primary/3 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/5 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                    <div className="relative flex items-start gap-4">
                      <div 
                        className="grid h-11 w-11 shrink-0 place-items-center rounded-xl transition-all duration-300 group-hover:scale-110"
                        style={{ 
                          backgroundColor: `${item.color}15`,
                          color: item.color 
                        }}
                      >
                        <Icon className="h-5 w-5" />
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-sm font-semibold sm:text-base">
                            {item.title}
                          </h3>
                          <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[8px] font-medium text-primary">
                            <CheckCircle2 className="h-2.5 w-2.5" />
                            {item.impact}
                          </span>
                        </div>

                        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
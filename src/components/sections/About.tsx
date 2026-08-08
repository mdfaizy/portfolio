import { motion } from "framer-motion";
import {
  Code2,
  Layers,
  Briefcase,
  Database,
  Server,
  Zap,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const About = () => {
  const stats = [
    {
      value: "2+",
      label: "Years Experience",
      icon: Briefcase,
    },
    {
      value: "5+",
      label: "Projects Built",
      icon: Code2,
    },
    {
      value: "MERN",
      label: "Primary Stack",
      icon: Layers,
    },
    {
      value: "Full Stack",
      label: "Development Focus",
      icon: Server,
    },
  ];

  const expertise = [
    {
      icon: Code2,
      title: "Frontend Development",
      desc: "React.js • Next.js • TypeScript • Tailwind CSS • Redux Toolkit",
    },
    {
      icon: Server,
      title: "Backend Development",
      desc: "Node.js • Express.js • REST APIs • JWT • RBAC • Socket.io",
    },
    {
      icon: Database,
      title: "Database Development",
      desc: "MongoDB • MySQL • SQL • Prisma • Mongoose • Query Optimization",
    },
    {
      icon: Layers,
      title: "Architecture & Deployment",
      desc: "SaaS • SSR • WebSockets • AWS EC2/S3 • Nginx • Docker • CI/CD",
    },
  ];

  return (
    <section
      id="about"
      className="relative overflow-hidden py-10 sm:py-24 lg:py-28"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/4 top-20 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute right-1/4 bottom-10 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="container mx-auto px-4">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          {/* LEFT COLUMN */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            {/* Section Label */}
            <div className="mb-8">
              <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 font-mono text-xs tracking-widest text-primary">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                01 — ABOUT ME
              </p>

              <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
                Building Digital
                <br />
                <span className="bg-gradient-to-r from-primary via-primary-glow to-primary bg-clip-text text-transparent">
                  Experiences
                </span>
              </h2>
            </div>

            {/* About Content */}
            <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                I'm a{" "}
                <span className="font-semibold text-foreground">
                  Full Stack MERN Developer
                </span>{" "}
                with{" "}
                <span className="font-semibold text-primary">
                  2+ years
                </span>{" "}
                of professional experience building scalable and
                production-ready web applications.
              </p>

              <p>
                I work across the complete development lifecycle — from
                building{" "}
                <span className="font-medium text-foreground">
                  responsive interfaces
                </span>{" "}
                with React.js and Next.js to developing{" "}
                <span className="font-medium text-foreground">
                  backend APIs and business logic
                </span>{" "}
                using Node.js and Express.js.
              </p>

              <p>
                My experience includes{" "}
                <span className="font-medium text-foreground">
                  MongoDB, MySQL, SQL, Prisma, authentication, RBAC,
                  real-time communication, and cloud deployment
                </span>
                . I've worked on School ERP SaaS platforms, e-commerce
                applications, admin dashboards, and business applications.
              </p>

              <p>
                I focus on writing{" "}
                <span className="font-medium text-foreground">
                  clean, maintainable, and scalable code
                </span>{" "}
                while keeping performance, usability, and production
                reliability in mind.
              </p>

              {/* Availability */}
              <div className="flex flex-wrap items-center gap-5 pt-4 text-sm">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
                  <span>Available for opportunities</span>
                </div>

                <div className="flex items-center gap-2">
                  <Zap className="h-4 w-4 text-primary" />
                  <span>Production-focused</span>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                asChild
                variant="default"
                className="group rounded-full"
              >
                <a href="#projects">
                  Explore My Work
                  <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>

              <Button
                asChild
                variant="outline"
                className="rounded-full"
              >
                <a
                  href="https://linkedin.com/in/mdgmfaizy2002"
                  target="_blank"
                  rel="noreferrer"
                >
                  Let's Connect
                </a>
              </Button>
            </div>
          </motion.div>

          {/* RIGHT COLUMN */}
          <div className="space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => {
                const Icon = stat.icon;

                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.08,
                    }}
                    className="group relative overflow-hidden rounded-2xl border border-border/50 bg-card p-5 transition-all duration-300 hover:border-primary/30 hover:shadow-elegant sm:p-6"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                    <div className="relative">
                      <Icon className="mb-3 h-5 w-5 text-primary" />

                      <div className="text-2xl font-bold text-gradient sm:text-3xl">
                        {stat.value}
                      </div>

                      <div className="mt-1 text-xs text-muted-foreground">
                        {stat.label}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Expertise */}
            <div className="space-y-4">
              {expertise.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.1,
                    }}
                    className="group relative overflow-hidden rounded-2xl border border-border/50 bg-card p-5 transition-all duration-300 hover:border-primary/30 hover:shadow-elegant"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                    <div className="relative flex items-start gap-4">
                      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                        <Icon className="h-5 w-5" />
                      </div>

                      <div>
                        <h3 className="text-sm font-semibold sm:text-base">
                          {item.title}
                        </h3>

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
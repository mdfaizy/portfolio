// // import { motion } from "framer-motion";
// // import { Code2, Rocket, Layers } from "lucide-react";

// // const stats = [
// //   {
// //     value: "1.8+",
// //     label: "Years Experience",
// //   },
// //   {
// //     value: "10+",
// //     label: "Projects Completed",
// //   },
// //   {
// //     value: "15+",
// //     label: "Technologies",
// //   },
// // ];

// // const pillars = [
// //   {
// //     icon: Code2,
// //     title: "Frontend Development",
// //     body: "Building responsive, modern and interactive web applications using React.js, Next.js, TypeScript, Tailwind CSS and Redux Toolkit.",
// //   },
// //   {
// //     icon: Layers,
// //     title: "Backend Development",
// //     body: "Developing scalable REST APIs, authentication systems and business logic using Node.js, Express.js, MongoDB and MySQL.",
// //   },
// //   {
// //     icon: Rocket,
// //     title: "Deployment & Optimization",
// //     body: "Deploying production-ready applications with Git, AWS S3, VPS, Vercel and optimizing performance for better user experience.",
// //   },
// // ];

// // const About = () => {
// //   return (
// //     <section id="about" className="relative py-24 sm:py-32">
// //       <div className="container">
// //         <motion.div
// //           initial={{ opacity: 0, y: 30 }}
// //           whileInView={{ opacity: 1, y: 0 }}
// //           viewport={{ once: true, margin: "-100px" }}
// //           transition={{ duration: 0.6 }}
// //           className="max-w-3xl mb-16"
// //         >
// //           <p className="font-mono text-xs uppercase tracking-widest text-primary mb-3">
// //             01 — About
// //           </p>
// //           <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
// //   About <span className="text-gradient">Me</span>
// // </h2>
// //           <p className="text-lg text-muted-foreground leading-relaxed">
// //   I am a <span className="font-semibold text-foreground">Frontend, Backend and Full Stack MERN Developer</span>
// //   with <span className="font-semibold text-primary">1.8+ years</span> of professional experience building
// //   scalable, responsive and production-ready web applications.

// //   <br /><br />

// //   My expertise includes <strong>React.js, Next.js, TypeScript, JavaScript,
// //   Node.js, Express.js, MongoDB, MySQL, Redux Toolkit, Tailwind CSS,
// //   REST APIs, JWT Authentication and AWS S3</strong>.

// //   <br /><br />

// //   I have worked on <strong>School ERP SaaS, E-Commerce Platforms,
// //   Corporate Websites, Doctor Service Platforms and Admin Dashboards</strong>,
// //   delivering secure, high-performance and user-friendly applications.

// //   <br /><br />

// //   I am passionate about writing clean, maintainable code and continuously
// //   learning modern technologies to build real-world business solutions.
// // </p>
// //         </motion.div>

// //         <div className="grid sm:grid-cols-3 gap-4 mb-12">
// //           {stats.map((s, i) => (
// //             <motion.div
// //               key={s.label}
// //               initial={{ opacity: 0, y: 20 }}
// //               whileInView={{ opacity: 1, y: 0 }}
// //               viewport={{ once: true }}
// //               transition={{ duration: 0.5, delay: i * 0.1 }}
// //               className="rounded-2xl p-6 bg-gradient-card border border-border/50 shadow-card"
// //             >
// //               <div className="text-3xl sm:text-4xl font-bold text-gradient mb-1">{s.value}</div>
// //               <div className="text-sm text-muted-foreground">{s.label}</div>
// //             </motion.div>
// //           ))}
// //         </div>

// //         <div className="grid md:grid-cols-3 gap-4">
// //           {pillars.map((p, i) => (
// //             <motion.div
// //               key={p.title}
// //               initial={{ opacity: 0, y: 20 }}
// //               whileInView={{ opacity: 1, y: 0 }}
// //               viewport={{ once: true }}
// //               transition={{ duration: 0.5, delay: i * 0.1 }}
// //               className="group rounded-2xl p-6 bg-card border border-border/50 hover:border-primary/40 hover:shadow-elegant transition-smooth"
// //             >
// //               <div className="h-11 w-11 rounded-xl bg-gradient-primary grid place-items-center mb-4 shadow-elegant">
// //                 <p.icon className="h-5 w-5 text-primary-foreground" />
// //               </div>
// //               <h3 className="font-semibold text-lg mb-1.5">{p.title}</h3>
// //               <p className="text-sm text-muted-foreground">{p.body}</p>
// //             </motion.div>
// //           ))}
// //         </div>
// //       </div>
// //     </section>
// //   );
// // };

// // export default About;


// import { motion } from "framer-motion";
// import { Code2, Rocket, Layers } from "lucide-react";

// const stats = [
//   { value: "1.8+", label: "Years Experience" },
//   { value: "10+", label: "Projects Completed" },
//   { value: "15+", label: "Technologies" },
// ];

// const pillars = [
//   {
//     icon: Code2,
//     title: "Frontend Development",
//     body: "Building responsive, modern and interactive web applications using React.js, Next.js, TypeScript, Tailwind CSS and Redux Toolkit.",
//   },
//   {
//     icon: Layers,
//     title: "Backend Development",
//     body: "Developing scalable REST APIs, authentication systems and business logic using Node.js, Express.js, MongoDB and MySQL.",
//   },
//   {
//     icon: Rocket,
//     title: "Deployment & Optimization",
//     body: "Deploying production-ready applications with Git, AWS S3, VPS, Vercel and optimizing performance for better user experience.",
//   },
// ];

// const About = () => {
//   return (
//     <section id="about" className="relative py-24 sm:py-32">
//       <div className="container">
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, margin: "-100px" }}
//           transition={{ duration: 0.6 }}
//           className="max-w-3xl mb-16"
//         >
//           <p className="font-mono text-xs uppercase tracking-widest text-primary mb-3">
//             01 — About
//           </p>
//           <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
//             About <span className="text-gradient">Me</span>
//           </h2>

//           <div className="text-lg text-muted-foreground leading-relaxed space-y-4">
//             <p>
//               I'm a <span className="font-semibold text-foreground">Full Stack MERN Developer</span> based
//               in India with <span className="font-semibold text-primary">1.8+ years</span> of hands-on
//               experience shipping production applications — not just tutorials. I care about the difference
//               between "it works on my machine" and "it works for 500 real users at 2 AM."
//             </p>

//             <p>
//               Right now I'm building a <strong>School ERP SaaS platform</strong> from the ground up —
//               admissions, fee management, and attendance modules with role-based access, multi-tenant
//               data isolation, and audit trails. Alongside that, I've shipped e-commerce platforms, corporate
//               websites, and doctor service booking systems using{" "}
//               <strong>React.js, Next.js, TypeScript, Node.js, Express.js, MongoDB, MySQL and Prisma</strong>.
//             </p>

//             <p>
//               I'm particular about clean, maintainable code — proper validation, sensible component
//               structure, and UIs that don't feel like a first draft. If you're hiring for a role where
//               someone needs to own a feature end-to-end, that's the kind of work I want to keep doing.
//             </p>
//           </div>
//         </motion.div>

//         <div className="grid sm:grid-cols-3 gap-4 mb-12">
//           {stats.map((s, i) => (
//             <motion.div
//               key={s.label}
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.5, delay: i * 0.1 }}
//               className="rounded-2xl p-6 bg-gradient-card border border-border/50 shadow-card"
//             >
//               <div className="text-3xl sm:text-4xl font-bold text-gradient mb-1">{s.value}</div>
//               <div className="text-sm text-muted-foreground">{s.label}</div>
//             </motion.div>
//           ))}
//         </div>

//         <div className="grid md:grid-cols-3 gap-4">
//           {pillars.map((p, i) => (
//             <motion.div
//               key={p.title}
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.5, delay: i * 0.1 }}
//               className="group rounded-2xl p-6 bg-card border border-border/50 hover:border-primary/40 hover:shadow-elegant transition-smooth"
//             >
//               <div className="h-11 w-11 rounded-xl bg-gradient-primary grid place-items-center mb-4 shadow-elegant">
//                 <p.icon className="h-5 w-5 text-primary-foreground" />
//               </div>
//               <h3 className="font-semibold text-lg mb-1.5">{p.title}</h3>
//               <p className="text-sm text-muted-foreground">{p.body}</p>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default About;


import { motion } from "framer-motion";
import { 
  Code2, 
  Rocket, 
  Layers, 
  Briefcase, 
  Users, 
  Award,
  Zap,
  ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";

const About = () => {
  return (
    <section id="about" className="relative py-28 sm:py-36 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent" />
        <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-gradient-to-r from-primary-glow/5 to-transparent" />
      </div>

      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-8">
              <p className="inline-flex items-center gap-2 font-mono text-xs tracking-widest text-primary mb-3 bg-primary/10 px-4 py-1.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                01 — About Me
              </p>
              <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
                Building Digital
                <br />
                <span className="text-gradient bg-gradient-to-r from-primary via-primary-glow to-primary bg-clip-text text-transparent">
                  Excellence
                </span>
              </h2>
            </div>

            <div className="space-y-4 text-base text-muted-foreground leading-relaxed">
              <p>
                I'm a <span className="text-foreground font-semibold">Full Stack MERN Developer</span> with 
                <span className="text-primary font-semibold"> 1.8+ years</span> of professional experience 
                crafting scalable, responsive, and production-ready web applications.
              </p>
              <p>
                My expertise spans the entire development lifecycle — from designing 
                <span className="text-foreground font-medium"> pixel-perfect UIs</span> with React.js and 
                Next.js to building <span className="text-foreground font-medium"> robust backend systems</span> 
                with Node.js, Express.js, and MongoDB.
              </p>
              <p>
                I've delivered solutions for <span className="text-foreground font-medium">School ERP SaaS</span>, 
                <span className="text-foreground font-medium"> E-Commerce Platforms</span>, Corporate Websites, 
                and Admin Dashboards — ensuring <span className="text-foreground font-medium">high performance</span>, 
                security, and exceptional user experiences.
              </p>
              <div className="pt-4 flex items-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span>Available for work</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="h-4 w-4 text-primary" />
                  <span>100% Delivery Rate</span>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="default" className="rounded-full group">
                <a href="#projects">
                  Explore My Work
                  <ChevronRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <Button asChild variant="outline" className="rounded-full">
                <a href="https://linkedin.com/in/mdgmfaizy2002" target="_blank" rel="noreferrer">
                  Let's Connect
                </a>
              </Button>
            </div>
          </motion.div>

          {/* Right Column - Stats & Pillars */}
          <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: "1.8+", label: "Years Experience", icon: Briefcase },
                { value: "10+", label: "Projects Completed", icon: Code2 },
                { value: "15+", label: "Technologies", icon: Layers },
                { value: "100%", label: "Client Satisfaction", icon: Users },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="group relative overflow-hidden rounded-2xl p-6 bg-card border border-border/50 hover:border-primary/30 hover:shadow-elegant transition-all duration-300"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative">
                    <stat.icon className="h-5 w-5 text-primary mb-2" />
                    <div className="text-2xl sm:text-3xl font-bold text-gradient">{stat.value}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{stat.label}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Expertise Pillars */}
            <div className="space-y-4">
              {[
                {
                  icon: Code2,
                  title: "Frontend Development",
                  desc: "React.js • Next.js • TypeScript • Tailwind CSS • Redux Toolkit",
                  color: "from-blue-500 to-cyan-400"
                },
                {
                  icon: Layers,
                  title: "Backend Development",
                  desc: "Node.js • Express.js • MongoDB • MySQL • JWT • REST APIs",
                  color: "from-purple-500 to-pink-400"
                },
                
              ].map((pillar, i) => (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="group relative rounded-2xl p-5 bg-card border border-border/50 hover:border-primary/30 hover:shadow-elegant transition-all duration-300"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="flex items-start gap-4 relative">
                    <div className={`flex-shrink-0 h-11 w-11 rounded-xl bg-gradient-to-br ${pillar.color} grid place-items-center shadow-elegant`}>
                      <pillar.icon className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm sm:text-base">{pillar.title}</h3>
                      <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{pillar.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
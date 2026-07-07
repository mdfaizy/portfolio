// import { motion } from "framer-motion";
// import { ArrowRight, Download, Github, Linkedin, Mail, Sparkles } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import heroBg from "@/assets/hero-bg.jpg";

// const Hero = () => {
//   return (
//     <section
//       id="home"
//       className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-16"
//     >
//       {/* Background layers */}
//       <div className="absolute inset-0 -z-10">
//         <img
//           src={heroBg}
//           alt=""
//           aria-hidden="true"
//           width={1920}
//           height={1280}
//           className="absolute inset-0 w-full h-full object-cover opacity-20 dark:opacity-30"
//         />
//         <div className="absolute inset-0 bg-gradient-hero" />
//         <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,hsl(var(--primary)/0.15),transparent_60%)]" />
//       </div>

//       {/* Floating orbs */}
//       <div className="absolute top-1/4 -left-20 h-72 w-72 rounded-full bg-primary/20 blur-3xl animate-float -z-10" />
//       <div
//         className="absolute bottom-1/4 -right-20 h-96 w-96 rounded-full bg-primary-glow/20 blur-3xl animate-float -z-10"
//         style={{ animationDelay: "2s" }}
//       />

//       <div className="container relative">
//         <motion.div
//           initial="hidden"
//           animate="visible"
//           variants={{
//             hidden: {},
//             visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
//           }}
//           className="max-w-4xl mx-auto text-center"
//         >
//           <motion.div
//             variants={{
//               hidden: { opacity: 0, y: 20 },
//               visible: { opacity: 1, y: 0 },
//             }}
//             className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs font-medium mb-8"
//           >
//             <Sparkles className="h-3.5 w-3.5 text-primary" />
//             <span className="text-muted-foreground">Open to Frontend • Backend • Full Stack Opportunities</span>
//           </motion.div>

//           <motion.h1
//             variants={{
//               hidden: { opacity: 0, y: 20 },
//               visible: { opacity: 1, y: 0 },
//             }}
//             className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.05] mb-6"
//           >
//             Md Gul Moajjam  
//             <br />
//             <span className="text-gradient">Faizy</span>
//           </motion.h1>

//           <motion.p
//             variants={{
//               hidden: { opacity: 0, y: 20 },
//               visible: { opacity: 1, y: 0 },
//             }}
//             className="text-base sm:text-lg md:text-xl text-muted-foreground font-medium mb-3"
//           >
//            Frontend Developer • Backend Developer • Full Stack MERN Developer
//           </motion.p>

//           <motion.p
//             variants={{
//               hidden: { opacity: 0, y: 20 },
//               visible: { opacity: 1, y: 0 },
//             }}
//             className="text-sm sm:text-base text-muted-foreground/80 max-w-2xl mx-auto mb-10"
//           >
//           I build modern, responsive, and scalable web applications using React.js, Next.js, TypeScript, Node.js, Express.js, MongoDB, and MySQL. Passionate about creating intuitive user experiences, robust backend systems, and production-ready full-stack applications.
//           </motion.p>
//           <motion.div className="flex flex-wrap justify-center gap-4 mb-3 text-sm text-muted-foreground">

// <span>✔ 1.8+ Years Experience</span>

// <span>✔ 10+ Projects</span>

// <span>✔ Available Immediately</span>

// </motion.div>

//           <motion.div
//             variants={{
//               hidden: { opacity: 0, y: 20 },
//               visible: { opacity: 1, y: 0 },
//             }}
//             className="flex flex-wrap items-center justify-center gap-3 mb-12"
//           >
//             <Button asChild size="lg" className="bg-gradient-primary text-primary-foreground shadow-elegant hover:shadow-glow transition-smooth border-0">
//               <a href="#projects">
//                 View Projects <ArrowRight className="ml-1 h-4 w-4" />
//               </a>
//             </Button>
//             <Button asChild size="lg" variant="outline" className="glass">
//               <a href="https://drive.google.com/file/d/18sUDLVHt9MB_HX6pu4tyeQ_h-xZUzUGK/view?usp=sharing" target="_blank" rel="noreferrer">
//                 <Download className="mr-1 h-4 w-4" /> Download Resume
//               </a>
//             </Button>
            
//           </motion.div>

//           <motion.div
//             variants={{
//               hidden: { opacity: 0 },
//               visible: { opacity: 1 },
//             }}
//             className="flex items-center justify-center gap-4"
//           >
//             {[
//               { icon: Github, href: "https://github.com/mdfaizy", label: "GitHub" },
//               { icon: Linkedin, href: "https://linkedin.com/in/mdgmfaizy2002", label: "LinkedIn" },
//               { icon: Mail, href: "mailto:mdgmfaizy@gmail.com", label: "Email" },
//             ].map(({ icon: Icon, href, label }) => (
//               <a
//                 key={label}
//                 href={href}
//                 aria-label={label}
//                 target="_blank"
//                 rel="noreferrer"
//                 className="h-10 w-10 grid place-items-center rounded-full glass text-muted-foreground hover:text-foreground hover:scale-110 transition-smooth"
//               >
//                 <Icon className="h-4 w-4" />
//               </a>
//             ))}
//           </motion.div>
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default Hero;

import { motion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin, Mail, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-16"
    >
      {/* Background layers with enhanced depth */}
      <div className="absolute inset-0 -z-10">
        <img
          src={heroBg}
          alt=""
          aria-hidden="true"
          width={1920}
          height={1280}
          className="absolute inset-0 w-full h-full object-cover opacity-20 dark:opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,hsl(var(--primary)/0.15),transparent_60%)]" />
        {/* subtle grid overlay for modern look */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-40" />
      </div>

      {/* Floating orbs with refined animation */}
      <div className="absolute top-1/4 -left-20 h-72 w-72 rounded-full bg-primary/20 blur-3xl animate-float -z-10" />
      <div
        className="absolute bottom-1/4 -right-20 h-96 w-96 rounded-full bg-primary-glow/20 blur-3xl animate-float -z-10"
        style={{ animationDelay: "2s" }}
      />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[40rem] w-[40rem] rounded-full bg-primary/5 blur-3xl -z-10" />

      <div className="container relative">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
          }}
          className="max-w-4xl mx-auto text-center"
        >
          {/* Badge */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs font-medium mb-8 border border-primary/10 shadow-sm"
          >
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            <span className="text-muted-foreground">Open to Frontend • Backend • Full Stack Opportunities</span>
          </motion.div>

          {/* Name with gradient and glow */}
          <motion.h1
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.05] mb-6"
          >
            Md Gul Moajjam  
            <br />
            <span className="text-gradient relative inline-block">
              Faizy
              <span className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-primary/50 via-primary to-primary/50 blur-sm" />
            </span>
          </motion.h1>

          {/* Titles */}
          <motion.p
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            className="text-base sm:text-lg md:text-xl text-muted-foreground font-medium mb-3"
          >
           Frontend Developer • Backend Developer • Full Stack MERN Developer
          </motion.p>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            className="text-sm sm:text-base text-muted-foreground/80 max-w-2xl mx-auto mb-10"
          >
          I build modern, responsive, and scalable web applications using React.js, Next.js, TypeScript, Node.js, Express.js, MongoDB, and MySQL. Passionate about creating intuitive user experiences, robust backend systems, and production-ready full-stack applications.
          </motion.p>

          {/* Stats with icons and better styling */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            className="flex flex-wrap justify-center gap-6 mb-8 text-sm text-muted-foreground"
          >
            <span className="flex items-center gap-2 bg-background/40 backdrop-blur-sm px-4 py-2 rounded-full border border-primary/10">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              ✔ 1.8+ Years Experience
            </span>
            <span className="flex items-center gap-2 bg-background/40 backdrop-blur-sm px-4 py-2 rounded-full border border-primary/10">
              <span className="w-2 h-2 rounded-full bg-blue-400" />
              ✔ 10+ Projects
            </span>
            <span className="flex items-center gap-2 bg-background/40 backdrop-blur-sm px-4 py-2 rounded-full border border-primary/10">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              ✔ Available Immediately
            </span>
          </motion.div>

          {/* Buttons with hover effects */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            className="flex flex-wrap items-center justify-center gap-3 mb-12"
          >
            <Button asChild size="lg" className="bg-gradient-primary text-primary-foreground shadow-elegant hover:shadow-glow transition-smooth border-0 relative overflow-hidden group">
              <a href="#projects">
                <span className="relative z-10 flex items-center">
                  View Projects <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
                <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="glass border-primary/20 hover:border-primary/40 backdrop-blur-sm">
              <a href="https://drive.google.com/file/d/18sUDLVHt9MB_HX6pu4tyeQ_h-xZUzUGK/view?usp=sharing" target="_blank" rel="noreferrer">
                <Download className="mr-1 h-4 w-4" /> Download Resume
              </a>
            </Button>
          </motion.div>

          {/* Social icons with tooltip-like effect */}
          <motion.div
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1 },
            }}
            className="flex items-center justify-center gap-4"
          >
            {[
              { icon: Github, href: "https://github.com/mdfaizy", label: "GitHub" },
              { icon: Linkedin, href: "https://linkedin.com/in/mdgmfaizy2002", label: "LinkedIn" },
              { icon: Mail, href: "mailto:mdgmfaizy@gmail.com", label: "Email" },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noreferrer"
                className="relative h-10 w-10 grid place-items-center rounded-full glass text-muted-foreground hover:text-foreground hover:scale-110 transition-all duration-300 border border-transparent hover:border-primary/20 group"
              >
                <Icon className="h-4 w-4" />
                <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[10px] opacity-0 group-hover:opacity-100 transition-opacity bg-background/80 px-2 py-0.5 rounded backdrop-blur-sm whitespace-nowrap">
                  {label}
                </span>
              </a>
            ))}
          </motion.div>

         

          {/* Left side decorative element */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="absolute -left-8 top-1/2 hidden lg:flex flex-col items-start gap-1"
          >
            <div className="h-12 w-0.5 bg-gradient-to-b from-primary/0 via-primary/40 to-primary/0" />
            <span className="text-[10px] tracking-widest text-muted-foreground/50 [writing-mode:vertical-rl]">
              AVAILABLE
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
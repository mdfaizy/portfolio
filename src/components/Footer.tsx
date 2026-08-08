// import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";

// const Footer = () => {
//   return (
//     <footer className="border-t border-border/50 bg-background">
//       <div className="container py-10">

//         {/* Top */}
//         <div className="flex flex-col md:flex-row items-center justify-between gap-8">

//           <div>
//             <h3 className="text-2xl font-bold text-gradient">
//               MD Gul Moajjam Faizy
//             </h3>

//             <p className="mt-2 max-w-md text-sm text-muted-foreground">
//               Frontend & Full Stack MERN Developer passionate about building
//               modern, scalable and high-performance web applications.
//             </p>
//           </div>

//           <div className="flex gap-4">

//             <a
//               href="https://github.com/mdfaizy"
//               target="_blank"
//               rel="noreferrer"
//               className="rounded-full border p-3 hover:bg-primary hover:text-white transition"
//             >
//               <Github size={18} />
//             </a>

//             <a
//               href="https://linkedin.com/in/mdgmfaizy2002"
//               target="_blank"
//               rel="noreferrer"
//               className="rounded-full border p-3 hover:bg-primary hover:text-white transition"
//             >
//               <Linkedin size={18} />
//             </a>

//             <a
//               href="mailto:mdgmfaizy@gmail.com"
//               className="rounded-full border p-3 hover:bg-primary hover:text-white transition"
//             >
//               <Mail size={18} />
//             </a>

//           </div>

//         </div>

//         {/* Divider */}

//         <div className="my-8 border-t border-border/40"></div>

//         {/* Bottom */}

//         <div className="flex flex-col md:flex-row items-center justify-between gap-4">

//           <p className="text-sm text-muted-foreground">
//             © {new Date().getFullYear()}{" "}
//             <span className="font-semibold text-foreground">
//               MD Gul Moajjam Faizy
//             </span>
//             . All Rights Reserved.
//           </p>

//           <div className="flex items-center gap-6">

//             <a
//               href="#home"
//               className="flex items-center gap-2 text-sm hover:text-primary transition"
//             >
//               Back to Top
//               <ArrowUp size={16} />
//             </a>

//           </div>

//         </div>

//       </div>
//     </footer>
//   );
// };

// export default Footer;


import {
  ArrowUp,
  Github,
  Linkedin,
  Mail,
  ExternalLink,
} from "lucide-react";

const navigation = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  {
    icon: Github,
    label: "GitHub",
    href: "https://github.com/mdfaizy",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://linkedin.com/in/mdgmfaizy2002",
  },
  {
    icon: Mail,
    label: "Email",
    href: "mailto:mdgmfaizy@gmail.com",
  },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-border/60 bg-card/20">
      {/* =========================================================
          BACKGROUND DECORATION
      ========================================================= */}

      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[10%] top-0 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />

        <div className="absolute bottom-0 right-[10%] h-64 w-64 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="container mx-auto px-4 py-12 sm:py-14">
        {/* =========================================================
            TOP SECTION
        ========================================================= */}

        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          {/* =======================================================
              BRAND
          ======================================================= */}

          <div className="max-w-md">
            <a
              href="#home"
              className="inline-block"
              aria-label="Go to homepage"
            >
              <h3 className="text-2xl font-bold tracking-tight">
                MD Gul Moajjam{" "}
                <span className="bg-gradient-to-r from-primary via-primary-glow to-primary bg-clip-text text-transparent">
                  Faizy
                </span>
              </h3>
            </a>

            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Full Stack Developer specializing in MERN, Next.js,
              TypeScript, MongoDB, and MySQL. I build scalable,
              responsive, and production-ready web applications.
            </p>

            {/* Availability */}

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-green-500/15 bg-green-500/5 px-3 py-1.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-60" />

                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
              </span>

              <span className="text-xs font-medium text-muted-foreground">
                Open to opportunities
              </span>
            </div>
          </div>

          {/* =======================================================
              NAVIGATION
          ======================================================= */}

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
              Navigation
            </p>

            <nav
              aria-label="Footer navigation"
              className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3"
            >
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-sm text-muted-foreground transition-colors duration-200 hover:text-primary"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* =======================================================
              CONNECT
          ======================================================= */}

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
              Connect
            </p>

            <div className="mt-4 space-y-2">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={
                      social.label === "Email" ? undefined : "_blank"
                    }
                    rel={
                      social.label === "Email"
                        ? undefined
                        : "noopener noreferrer"
                    }
                    className="group flex items-center gap-3 rounded-lg px-2 py-2 text-sm text-muted-foreground transition-all duration-200 hover:bg-primary/5 hover:text-primary"
                  >
                    <Icon
                      className="h-4 w-4"
                      aria-hidden="true"
                    />

                    <span>{social.label}</span>

                    {social.label !== "Email" && (
                      <ExternalLink
                        className="ml-auto h-3 w-3 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-60"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* =========================================================
            DIVIDER
        ========================================================= */}

        <div className="my-10 h-px bg-border/50" />

        {/* =========================================================
            BOTTOM
        ========================================================= */}

        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          {/* Copyright */}

          <p className="text-xs text-muted-foreground sm:text-sm">
            © {currentYear}{" "}
            <span className="font-medium text-foreground">
              MD Gul Moajjam Faizy
            </span>
            . All rights reserved.
          </p>

          {/* Right side */}

          <div className="flex items-center gap-4">
            <span className="hidden text-xs text-muted-foreground sm:inline">
              Built with React & Next.js
            </span>

            <a
              href="#home"
              className="group inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/40 px-3.5 py-2 text-xs font-medium text-muted-foreground transition-all duration-200 hover:border-primary/30 hover:bg-primary/5 hover:text-primary"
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
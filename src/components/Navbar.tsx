// import { useEffect, useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { Menu, Moon, Sun, X } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { useTheme } from "./ThemeProvider";
// const links = [
//   { href: "#home", label: "Home" },
//   { href: "#about", label: "About" },
//   { href: "#skills", label: "Skills" },
//   { href: "#experience", label: "Experience" },
//   { href: "#projects", label: "Projects" },
//   { href: "#contact", label: "Contact" },
// ];

// const Navbar = () => {
//   const { theme, toggleTheme } = useTheme();
//   const [scrolled, setScrolled] = useState(false);
//   const [open, setOpen] = useState(false);

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 16);
//     onScroll();
//     window.addEventListener("scroll", onScroll, { passive: true });
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   return (
//     <motion.header
//       initial={{ y: -40, opacity: 0 }}
//       animate={{ y: 0, opacity: 1 }}
//       transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
//       className={`fixed top-0 inset-x-0 z-50 transition-smooth ${
//         scrolled ? "glass shadow-card" : "bg-transparent"
//       }`}
//     >
//       <nav className="container flex items-center justify-between h-16">
//         <a href="#home" className="font-bold text-lg tracking-tight">
//           <span className="text-gradient">Faizy</span>
//           <span className="text-muted-foreground">.dev</span>
//         </a>

//         <ul className="hidden md:flex items-center gap-1">
//           {links.map((l) => (
//             <li key={l.href}>
//               <a
//                 href={l.href}
//                 className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-smooth rounded-md"
//               >
//                 {l.label}
//               </a>
//             </li>
//           ))}
//         </ul>


//         <div className="flex items-center gap-2">
//           <Button
//   asChild
//   size="sm"
//   className="hidden md:flex bg-gradient-primary text-white hover:scale-105 transition-all"
// >
//               <a href="https://drive.google.com/file/d/18sUDLVHt9MB_HX6pu4tyeQ_h-xZUzUGK/view?usp=sharing" target="_blank" rel="noreferrer">
//                  Download Resume
//               </a>
//             </Button>
//           <Button
//             variant="ghost"
//             size="icon"
//             onClick={toggleTheme}
//             aria-label="Toggle theme"
//             className="rounded-full"
//           >
//             {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
//           </Button>
//           <Button
//             variant="ghost"
//             size="icon"
//             className="md:hidden rounded-full"
//             onClick={() => setOpen((v) => !v)}
//             aria-label="Toggle menu"
//           >
//             {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
//           </Button>
//         </div>
//       </nav>

//       <AnimatePresence>
//         {open && (
//           <motion.div
//             initial={{ opacity: 0, height: 0 }}
//             animate={{ opacity: 1, height: "auto" }}
//             exit={{ opacity: 0, height: 0 }}
//             className="md:hidden glass border-t border-border/40"
//           >
//             <ul className="container py-4 flex flex-col gap-1">
//               {links.map((l) => (
//                 <li key={l.href}>
//                   <a
//                     href={l.href}
//                     onClick={() => setOpen(false)}
//                     className="block px-3 py-2.5 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary"
//                   >
//                     {l.label}
//                   </a>
//                 </li>
//               ))}
//             </ul>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </motion.header>
//   );
// };

// export default Navbar;


import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Download,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { useTheme } from "./ThemeProvider";

// ============================================================================
// NAVIGATION
// ============================================================================

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

// ============================================================================
// COMPONENT
// ============================================================================

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();

  const shouldReduceMotion = useReducedMotion();

  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // ==========================================================================
  // SCROLL + ACTIVE SECTION
  // ==========================================================================

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;

      setScrolled(scrollY > 20);

      const sections = links
        .map((link) => document.querySelector(link.href))
        .filter(Boolean);

      let currentSection = "home";

      sections.forEach((section) => {
        if (!section) return;

        const element = section as HTMLElement;

        const offsetTop = element.offsetTop - 140;

        if (scrollY >= offsetTop) {
          currentSection = element.id;
        }
      });

      setActiveSection(currentSection);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // ==========================================================================
  // ESCAPE KEY
  // ==========================================================================

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // ==========================================================================
  // CLOSE MOBILE MENU WHEN SCREEN RESIZES
  // ==========================================================================

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // ==========================================================================
  // BODY SCROLL LOCK
  // ==========================================================================

  useEffect(() => {
    if (!open) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // ==========================================================================
  // CLOSE MOBILE MENU
  // ==========================================================================

  const handleNavigation = () => {
    setOpen(false);
  };

  // ==========================================================================
  // RENDER
  // ==========================================================================

  return (
    <motion.header
      initial={{
        y: shouldReduceMotion ? 0 : -40,
        opacity: shouldReduceMotion ? 1 : 0,
      }}
      animate={{
        y: 0,
        opacity: 1,
      }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.5,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-border/50 bg-background/80 shadow-sm backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      {/* ====================================================================
          DESKTOP / MOBILE NAVBAR
      ==================================================================== */}

      <nav
        className="container mx-auto flex h-16 items-center justify-between px-4 sm:h-[68px]"
        aria-label="Main navigation"
      >
        {/* ==================================================================
            LOGO
        ================================================================== */}

        <a
          href="#home"
          onClick={handleNavigation}
          className="group flex items-center gap-1.5"
          aria-label="MD Gul Moajjam Faizy - Home"
        >
          <span className="text-lg font-bold tracking-tight text-foreground sm:text-xl">
            Faizy
          </span>

          <span className="font-mono text-sm font-semibold text-primary transition-colors group-hover:text-primary-glow">
            .dev
          </span>
        </a>

        {/* ==================================================================
            DESKTOP NAVIGATION
        ================================================================== */}

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((link) => {
            const sectionId = link.href.replace("#", "");

            const isActive = activeSection === sectionId;

            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {link.label}

                  {/* Active indicator */}

                  {isActive && (
                    <motion.span
                      layoutId="active-nav"
                      className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full bg-primary"
                      transition={{
                        duration: shouldReduceMotion ? 0 : 0.2,
                      }}
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* ==================================================================
            ACTIONS
        ================================================================== */}

        <div className="flex items-center gap-1.5">
          {/* Resume */}

          <Button
            asChild
            size="sm"
            className="hidden border-0 bg-gradient-primary text-primary-foreground shadow-sm transition-all hover:scale-[1.02] hover:shadow-glow md:flex"
          >
            <a
              href="/resume.pdf"
              download="MD_Gul_Moajjam_Faizy_Resume.pdf"
            >
              <Download
                className="mr-1.5 h-3.5 w-3.5"
                aria-hidden="true"
              />

              Resume
            </a>
          </Button>

          {/* Theme */}

          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label={
              theme === "dark"
                ? "Switch to light theme"
                : "Switch to dark theme"
            }
            className="h-9 w-9 rounded-full text-muted-foreground hover:text-foreground"
          >
            <motion.div
              initial={false}
              animate={{
                rotate: shouldReduceMotion
                  ? 0
                  : theme === "dark"
                    ? 180
                    : 0,
              }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.3,
              }}
            >
              {theme === "dark" ? (
                <Sun
                  className="h-4 w-4"
                  aria-hidden="true"
                />
              ) : (
                <Moon
                  className="h-4 w-4"
                  aria-hidden="true"
                />
              )}
            </motion.div>
          </Button>

          {/* Mobile menu */}

          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => setOpen((current) => !current)}
            aria-label={
              open ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={open}
            aria-controls="mobile-navigation"
            className="h-9 w-9 rounded-full md:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              {open ? (
                <motion.div
                  key="close"
                  initial={{
                    opacity: 0,
                    rotate: -90,
                  }}
                  animate={{
                    opacity: 1,
                    rotate: 0,
                  }}
                  exit={{
                    opacity: 0,
                    rotate: 90,
                  }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.15,
                  }}
                >
                  <X
                    className="h-5 w-5"
                    aria-hidden="true"
                  />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{
                    opacity: 0,
                    rotate: 90,
                  }}
                  animate={{
                    opacity: 1,
                    rotate: 0,
                  }}
                  exit={{
                    opacity: 0,
                    rotate: -90,
                  }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.15,
                  }}
                >
                  <Menu
                    className="h-5 w-5"
                    aria-hidden="true"
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </Button>
        </div>
      </nav>

      {/* ====================================================================
          MOBILE MENU
      ==================================================================== */}

      <AnimatePresence>
        {open && (
          <>
            {/* Overlay */}

            <motion.button
              type="button"
              aria-label="Close navigation menu"
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              exit={{
                opacity: 0,
              }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.2,
              }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 top-16 -z-10 bg-background/60 backdrop-blur-sm md:hidden"
            />

            {/* Menu */}

            <motion.div
              id="mobile-navigation"
              initial={{
                opacity: 0,
                height: 0,
              }}
              animate={{
                opacity: 1,
                height: "auto",
              }}
              exit={{
                opacity: 0,
                height: 0,
              }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.25,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="overflow-hidden border-t border-border/50 bg-background/95 backdrop-blur-xl md:hidden"
            >
              <div className="container mx-auto px-4 py-4">
                <ul className="space-y-1">
                  {links.map((link) => {
                    const sectionId = link.href.replace("#", "");

                    const isActive =
                      activeSection === sectionId;

                    return (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          onClick={handleNavigation}
                          className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                            isActive
                              ? "bg-primary/10 text-primary"
                              : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                          }`}
                        >
                          <span>{link.label}</span>

                          {isActive && (
                            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                          )}
                        </a>
                      </li>
                    );
                  })}
                </ul>

                {/* Mobile Resume */}

                <div className="mt-4 border-t border-border/50 pt-4">
                  <Button
                    asChild
                    className="w-full border-0 bg-gradient-primary text-primary-foreground"
                  >
                    <a
                      href="/"
                      download="MD_Gul_Moajjam_Faizy_Resume.pdf"
                      onClick={handleNavigation}
                    >
                      <Download
                        className="mr-2 h-4 w-4"
                        aria-hidden="true"
                      />

                      Download Resume
                    </a>
                  </Button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
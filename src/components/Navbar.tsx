import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Download,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/hooks/use-theme";
import { RESUME_ASSET } from "@/data/hero";
import BrandLogo from "@/components/BrandLogo";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
] as const;

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const shouldReduceMotion = useReducedMotion();

  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 16);

      if (scrollY < 100) {
        setActiveSection("home");
        return;
      }

      if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40) {
        setActiveSection("contact");
        return;
      }

      const offsetY = scrollY + 140;
      for (let i = links.length - 1; i >= 0; i--) {
        const id = links[i].href.slice(1);
        const element = document.getElementById(id);
        if (element && element.offsetTop <= offsetY) {
          setActiveSection(id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleNavigation = () => setOpen(false);

  return (
    <motion.header
      initial={{
        y: shouldReduceMotion ? 0 : -24,
        opacity: shouldReduceMotion ? 1 : 0,
      }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-border/70 bg-background/85 shadow-sm backdrop-blur-xl"
          : "border-b border-transparent bg-background/40 backdrop-blur-md"
      }`}
    >
      <nav
        className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-[68px] sm:px-6"
        aria-label="Main navigation"
      >
        {/* Brand + subtle availability indicator */}
        <div className="flex items-center gap-3">
          <a
            href="#home"
            onClick={handleNavigation}
            className="group flex items-center gap-2.5 rounded-lg px-1 py-1"
            aria-label="MD Gul Moajjam Faizy — Home"
          >
            <BrandLogo size="sm" />
            <span className="flex items-baseline gap-0.5">
              <span className="text-lg font-bold tracking-tight text-foreground sm:text-xl">
                Faizy
              </span>
              <span className="font-mono text-sm font-semibold text-primary transition-colors group-hover:text-primary-glow">
                .dev
              </span>
            </span>
          </a>

          <span className="hidden items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-400 xl:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
            Available
          </span>
        </div>

        {/* Desktop Pill Navigation */}
        <ul className="hidden items-center gap-0.5 rounded-full border border-border/70 bg-card/70 p-1 backdrop-blur-md md:flex">
          {links.map((link) => {
            const sectionId = link.href.slice(1);
            const isActive = activeSection === sectionId;

            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative block rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 lg:text-sm ${
                    isActive
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-pill"
                      className="absolute inset-0 -z-10 rounded-full border border-primary/25 bg-primary/10"
                      transition={{ duration: shouldReduceMotion ? 0 : 0.22 }}
                    />
                  )}
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <Button
            asChild
            size="sm"
            variant="ghost"
            className="hidden rounded-full px-3 text-xs font-medium text-muted-foreground hover:text-foreground lg:inline-flex"
          >
            <a href="#contact">
              Hire Me
              <ArrowUpRight className="ml-1 h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </Button>

          <Button
            asChild
            size="sm"
            className="hidden rounded-full border-0 bg-gradient-primary px-4 text-primary-foreground shadow-sm transition-all hover:opacity-95 hover:shadow-md md:inline-flex"
          >
            <a href={RESUME_ASSET.pdfUrl} download={RESUME_ASSET.pdfFilename}>
              <Download className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
              Resume
            </a>
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
            }
            className="h-9 w-9 rounded-full border border-border/60 bg-card/50 text-muted-foreground hover:border-primary/40 hover:text-foreground"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => setOpen((current) => !current)}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            className="h-9 w-9 rounded-full border border-border/60 bg-card/50 md:hidden"
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </Button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 top-16 -z-10 bg-background/70 backdrop-blur-sm md:hidden"
            />

            <motion.div
              id="mobile-navigation"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.25,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="overflow-hidden border-t border-border/60 bg-background/95 shadow-xl backdrop-blur-xl md:hidden"
            >
              <div className="container mx-auto px-4 py-5">
                <ul className="space-y-1">
                  {links.map((link) => {
                    const sectionId = link.href.slice(1);
                    const isActive = activeSection === sectionId;

                    return (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          onClick={handleNavigation}
                          aria-current={isActive ? "location" : undefined}
                          className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                            isActive
                              ? "bg-primary/10 text-primary"
                              : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                          }`}
                        >
                          <span>{link.label}</span>
                          {isActive && (
                            <span
                              className="h-1.5 w-1.5 rounded-full bg-primary"
                              aria-hidden="true"
                            />
                          )}
                        </a>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-4 space-y-2.5 border-t border-border/60 pt-4">
                  <p className="px-1 font-mono text-[11px] text-muted-foreground">
                    Noida · Delhi NCR · Gurgaon · Remote
                  </p>
                  <div className="grid grid-cols-2 gap-2.5">
                    <Button
                      asChild
                      variant="outline"
                      className="w-full rounded-xl"
                    >
                      <a href="#contact" onClick={handleNavigation}>
                        Hire Me
                      </a>
                    </Button>
                    <Button
                      asChild
                      className="w-full rounded-xl border-0 bg-gradient-primary text-primary-foreground"
                    >
                      <a
                        href={RESUME_ASSET.pdfUrl}
                        download={RESUME_ASSET.pdfFilename}
                        onClick={handleNavigation}
                      >
                        <Download className="mr-1.5 h-4 w-4" aria-hidden="true" />
                        Resume
                      </a>
                    </Button>
                  </div>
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

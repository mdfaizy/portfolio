// import { motion } from "framer-motion";
// import { z } from "zod";
// import { Github, Linkedin, Mail, Send, Phone,  MapPin, } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// import { Label } from "@/components/ui/label";


// const Contact = () => {
  

//   return (
//     <section id="contact" className="relative py-24 sm:py-32 bg-gradient-mesh">
//       <div className="container">
//         <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, margin: "-100px" }}
//             transition={{ duration: 0.6 }}
//           >
//             <p className="font-mono text-xs uppercase tracking-widest text-primary mb-3">
//               06 — Contact
//             </p>
//             <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
//               Let's Work <span className="text-gradient">Together</span>
//             </h2>
//             <p className="text-lg text-muted-foreground mb-8 leading-8">
//   I'm actively looking for Frontend, Backend and Full Stack Developer
//   opportunities.

//   Whether you have a full-time role, freelance project, internship or
//   collaboration opportunity, feel free to get in touch.

//   I'd be happy to discuss how I can contribute to your team.
// </p>
// <div className="mb-8">
//     <span className="inline-flex items-center rounded-full bg-green-500/10 border border-green-500/20 px-4 py-2 text-sm font-medium text-green-500">
//       🟢 Available for Frontend • Backend • Full Stack Roles
//     </span>
//   </div>
//             <div className="grid sm:grid-cols-2 gap-4">
//             {[
//   {
//     icon: Mail,
//     label: "mdgmfaizy@gmail.com",
//     href: "mailto:mdgmfaizy@gmail.com",
//   },
//   {
//     icon: Phone,
//     label: "+91 7254065338",
//     href: "tel:+917254065338",
//   },
//   {
//     icon: Linkedin,
//     label: "LinkedIn Profile",
//     href: "https://linkedin.com/in/mdgmfaizy2002",
//   },
//   {
//     icon: Github,
//     label: "GitHub Portfolio",
//     href: "https://github.com/mdfaizy",
//   },
//   {
//     icon: MapPin,
//     label: "New Delhi, Okhla, India",
//     href: "#",
//   },
// ].map(({ icon: Icon, label, href }) => (
//   <a
//     key={label}
//     href={href}
//     target={href.startsWith("http") ? "_blank" : undefined}
//     rel="noreferrer"
//     className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border/50 hover:border-primary hover:shadow-lg transition-all"
//   >
//     <span className="h-10 w-10 grid place-items-center rounded-lg bg-gradient-primary">
//       <Icon className="h-5 w-5 text-primary-foreground" />
//     </span>

//     <span className="text-sm font-medium">{label}</span>
//   </a>
// ))}
//             </div>
//           </motion.div>

          

//           <motion.form
            
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, margin: "-100px" }}
//             transition={{ duration: 0.6, delay: 0.1 }}
//             className="rounded-2xl p-6 sm:p-8 bg-card border border-border/50 shadow-card space-y-4"
//           >
//             <div className="grid sm:grid-cols-2 gap-4">
//               <div className="space-y-2">
//                 <Label htmlFor="name">Name</Label>
//                 <Input id="name" name="name" placeholder="Your name" maxLength={100} required />
//               </div>
//               <div className="space-y-2">
//                 <Label htmlFor="email">Email</Label>
//                 <Input id="email" name="email" type="email" placeholder="you@email.com" maxLength={255} required />
//               </div>
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="message">Message</Label>
//               <Textarea
//                 id="message"
//                 name="message"
//                 placeholder="Tell me about your project..."
//                 rows={5}
//                 maxLength={1000}
//                 required
//               />
//             </div>
//             <Button
//               type="submit"
             
//               className="w-full bg-gradient-primary text-primary-foreground shadow-elegant hover:shadow-glow transition-smooth border-0"
//             >
//               {(<><Send className="h-4 w-4 mr-1" /> Send Message</>)}
//             </Button>
//           </motion.form>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Contact;


import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { z } from "zod";
import {
  Github,
  Linkedin,
  Mail,
  Send,
  Phone,
  MapPin,
  CheckCircle2,
  ArrowUpRight,
  MessageSquare,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

// ============================================================================
// VALIDATION
// ============================================================================

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(100, "Name is too long."),

  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(255, "Email is too long."),

  message: z
    .string()
    .trim()
    .min(10, "Message should be at least 10 characters.")
    .max(1000, "Message should not exceed 1000 characters."),
});

type ContactFormData = z.infer<typeof contactSchema>;

type FormErrors = Partial<Record<keyof ContactFormData, string>>;

// ============================================================================
// CONTACT INFORMATION
// ============================================================================

const contactDetails = [
  {
    icon: Mail,
    label: "Email",
    value: "mdgmfaizy@gmail.com",
    href: "mailto:mdgmfaizy@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 7254065338",
    href: "tel:+917254065338",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "New Delhi, India",
    href: undefined,
  },
];

// ============================================================================
// SOCIAL LINKS
// ============================================================================

const socialLinks = [
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://linkedin.com/in/mdgmfaizy2002",
  },
  {
    icon: Github,
    label: "GitHub",
    href: "https://github.com/mdfaizy",
  },
];

// ============================================================================
// MAIN COMPONENT
// ============================================================================

const Contact = () => {
  const shouldReduceMotion = useReducedMotion();

  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  // ==========================================================================
  // INPUT CHANGE
  // ==========================================================================

  const handleChange = (
    field: keyof ContactFormData,
    value: string,
  ) => {
    setFormData((current) => ({
      ...current,
      [field]: value,
    }));

    // Clear field error while typing
    if (errors[field]) {
      setErrors((current) => ({
        ...current,
        [field]: undefined,
      }));
    }

    if (isSubmitted) {
      setIsSubmitted(false);
    }
  };

  // ==========================================================================
  // FORM SUBMIT
  // ==========================================================================

  const handleSubmit = (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    const result = contactSchema.safeParse(formData);

    if (!result.success) {
      const nextErrors: FormErrors = {};

      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof ContactFormData;

        if (!nextErrors[field]) {
          nextErrors[field] = issue.message;
        }
      });

      setErrors(nextErrors);
      return;
    }

    setErrors({});

    // ------------------------------------------------------------------------
    // Mailto fallback
    //
    // This does not require a backend.
    // Replace this later with your own API / email service.
    // ------------------------------------------------------------------------

    const subject = encodeURIComponent(
      `Portfolio Contact — ${result.data.name}`,
    );

    const body = encodeURIComponent(
      `Name: ${result.data.name}\n` +
        `Email: ${result.data.email}\n\n` +
        `Message:\n${result.data.message}`,
    );

    window.location.href =
      `mailto:mdgmfaizy@gmail.com?subject=${subject}&body=${body}`;

    setIsSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-20 sm:py-24 lg:py-28"
    >
      {/* ====================================================================
          BACKGROUND
      ==================================================================== */}

      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[10%] top-20 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />

        <div className="absolute bottom-10 right-[10%] h-80 w-80 rounded-full bg-primary/5 blur-3xl" />

        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="container mx-auto px-4">
        {/* ==================================================================
            HEADER
        ================================================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            margin: "-100px",
          }}
          transition={{
            duration: 0.6,
          }}
          className="mb-12 max-w-3xl"
        >
          {/* Label */}

          <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 font-mono text-xs tracking-widest text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />

            06 — CONTACT
          </p>

          {/* Heading */}

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Let's Work{" "}
            <span className="bg-gradient-to-r from-primary via-primary-glow to-primary bg-clip-text text-transparent">
              Together
            </span>
          </h2>

          {/* Description */}

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            I'm open to Full Stack Developer opportunities, freelance
            projects, and professional collaborations. If you have an
            opportunity or project in mind, I'd be happy to connect.
          </p>
        </motion.div>

        {/* ==================================================================
            MAIN GRID
        ================================================================== */}

        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-8">
          {/* =================================================================
              LEFT — CONTACT INFORMATION
          ================================================================= */}

          <motion.div
            initial={{
              opacity: 0,
              x: shouldReduceMotion ? 0 : -25,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              margin: "-80px",
            }}
            transition={{
              duration: 0.6,
            }}
            className="flex flex-col"
          >
            <div className="h-full rounded-2xl border border-border/60 bg-card/70 p-6 backdrop-blur-sm sm:p-7">
              {/* Header */}

              <div className="flex items-start gap-4">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                  <MessageSquare
                    className="h-5 w-5"
                    aria-hidden="true"
                  />
                </div>

                <div>
                  <h3 className="font-semibold text-foreground">
                    Get in touch
                  </h3>

                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    I'm available for professional opportunities and
                    development projects.
                  </p>
                </div>
              </div>

              {/* Contact details */}

              <div className="mt-8 space-y-3">
                {contactDetails.map((item) => {
                  const Icon = item.icon;

                  const content = (
                    <div className="flex items-center gap-3 rounded-xl border border-border/50 bg-background/40 p-3.5 transition-all duration-300 hover:border-primary/20 hover:bg-primary/5">
                      <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                        <Icon
                          className="h-4 w-4"
                          aria-hidden="true"
                        />
                      </div>

                      <div className="min-w-0">
                        <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                          {item.label}
                        </p>

                        <p className="mt-0.5 truncate text-sm font-medium text-foreground">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  );

                  if (item.href) {
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        className="block"
                      >
                        {content}
                      </a>
                    );
                  }

                  return (
                    <div key={item.label}>
                      {content}
                    </div>
                  );
                })}
              </div>

              {/* Availability */}

              <div className="mt-6 rounded-xl border border-green-500/10 bg-green-500/5 p-4">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-60" />

                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
                  </span>

                  <span className="text-sm font-medium text-foreground">
                    Open to opportunities
                  </span>
                </div>

                <p className="mt-2 pl-4 text-xs leading-relaxed text-muted-foreground">
                  Full Stack Developer · MERN · Next.js · TypeScript
                </p>
              </div>

              {/* Social links */}

              <div className="mt-auto pt-8">
                <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  Connect with me
                </p>

                <div className="flex gap-2">
                  {socialLinks.map((social) => {
                    const Icon = social.icon;

                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className="group flex items-center gap-2 rounded-lg border border-border/60 bg-background/40 px-3 py-2 text-xs font-medium text-muted-foreground transition-all duration-300 hover:border-primary/30 hover:bg-primary/5 hover:text-primary"
                      >
                        <Icon
                          className="h-4 w-4"
                          aria-hidden="true"
                        />

                        {social.label}

                        <ArrowUpRight
                          className="h-3 w-3 opacity-50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>

          {/* =================================================================
              RIGHT — CONTACT FORM
          ================================================================= */}

          <motion.div
            initial={{
              opacity: 0,
              x: shouldReduceMotion ? 0 : 25,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              margin: "-80px",
            }}
            transition={{
              duration: 0.6,
              delay: shouldReduceMotion ? 0 : 0.1,
            }}
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-border/60 bg-card/70 p-6 shadow-elegant backdrop-blur-sm sm:p-8"
            >
              {/* Form heading */}

              <div className="mb-7">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary">
                  Send a message
                </p>

                <h3 className="mt-1 text-xl font-semibold">
                  Tell me about your opportunity
                </h3>

                <p className="mt-1 text-xs text-muted-foreground">
                  I'll get back to you as soon as possible.
                </p>
              </div>

              {/* ============================================================
                  NAME + EMAIL
              ============================================================ */}

              <div className="grid gap-5 sm:grid-cols-2">
                {/* Name */}

                <div className="space-y-2">
                  <Label htmlFor="name">
                    Name
                  </Label>

                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={(event) =>
                      handleChange("name", event.target.value)
                    }
                    placeholder="Your name"
                    maxLength={100}
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={
                      errors.name ? "name-error" : undefined
                    }
                  />

                  {errors.name && (
                    <p
                      id="name-error"
                      className="text-xs text-destructive"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email */}

                <div className="space-y-2">
                  <Label htmlFor="email">
                    Email
                  </Label>

                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={(event) =>
                      handleChange("email", event.target.value)
                    }
                    placeholder="you@email.com"
                    maxLength={255}
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? "email-error" : undefined
                    }
                  />

                  {errors.email && (
                    <p
                      id="email-error"
                      className="text-xs text-destructive"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* ============================================================
                  MESSAGE
              ============================================================ */}

              <div className="mt-5 space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="message">
                    Message
                  </Label>

                  <span className="text-[10px] text-muted-foreground">
                    {formData.message.length}/1000
                  </span>
                </div>

                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={(event) =>
                    handleChange("message", event.target.value)
                  }
                  placeholder="Tell me about the role, project, or opportunity..."
                  rows={7}
                  maxLength={1000}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? "message-error" : undefined
                  }
                />

                {errors.message && (
                  <p
                    id="message-error"
                    className="text-xs text-destructive"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              {/* ============================================================
                  SUCCESS MESSAGE
              ============================================================ */}

              {isSubmitted && (
                <div className="mt-5 flex items-start gap-2 rounded-xl border border-green-500/20 bg-green-500/5 p-3 text-xs text-muted-foreground">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-green-500"
                    aria-hidden="true"
                  />

                  <span>
                    Your email client should open with the message
                    prepared. You can review it and send it from there.
                  </span>
                </div>
              )}

              {/* ============================================================
                  SUBMIT
              ============================================================ */}

              <Button
                type="submit"
                size="lg"
                className="mt-6 w-full border-0 bg-gradient-primary text-primary-foreground shadow-elegant transition-all hover:shadow-glow"
              >
                <Send
                  className="mr-2 h-4 w-4"
                  aria-hidden="true"
                />

                Send Message
              </Button>

              <p className="mt-3 text-center text-[10px] text-muted-foreground">
                Your message will open in your default email application.
              </p>
            </form>
          </motion.div>
        </div>

        {/* ==================================================================
            FOOTER CTA
        ================================================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.5,
            delay: shouldReduceMotion ? 0 : 0.15,
          }}
          className="mt-8"
        >
          <div className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-border/60 bg-card/40 p-5 text-center backdrop-blur-sm sm:flex-row sm:text-left sm:p-6">
            <div>
              <p className="text-sm font-semibold">
                Looking for a Full Stack Developer?
              </p>

              <p className="mt-1 text-xs text-muted-foreground">
                Let's discuss how I can contribute to your next project.
              </p>
            </div>

            <a
              href="mailto:mdgmfaizy@gmail.com"
              className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
            >
              <Mail
                className="h-3.5 w-3.5"
                aria-hidden="true"
              />

              Email Me
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
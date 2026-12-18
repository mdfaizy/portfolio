import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { z } from "zod";
import { toast } from "sonner";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RESUME_ASSET } from "@/data/hero";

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
  subject: z
    .string()
    .trim()
    .min(3, "Please enter a subject (at least 3 characters).")
    .max(150, "Subject is too long."),
  message: z
    .string()
    .trim()
    .min(10, "Message should be at least 10 characters.")
    .max(1500, "Message should not exceed 1500 characters."),
  honeypot: z.string().max(0).optional(),
});

type ContactFormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
  honeypot: string;
};

type FormErrors = Partial<Record<keyof ContactFormData, string>>;

const initialFormState: ContactFormData = {
  name: "",
  email: "",
  subject: "",
  message: "",
  honeypot: "",
};

const contactDetails = [
  {
    icon: Mail,
    label: "Email",
    value: "mdgmfaizy@gmail.com",
    href: "mailto:mdgmfaizy@gmail.com",
    copyable: true,
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 7254065338",
    href: "tel:+917254065338",
    copyable: true,
  },
  {
    icon: MapPin,
    label: "Locations",
    value: "Noida · Delhi NCR · Gurgaon · Remote",
    href: undefined,
    copyable: false,
  },
] as const;

const socialLinks = [
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/mdgmfaizy2002/",
  },
  {
    icon: Github,
    label: "GitHub",
    href: "https://github.com/mdfaizy",
  },
] as const;

const quickTopics = [
  "Full-Time Role",
  "Interview / Screening",
  "Freelance Project",
  "Collaboration",
] as const;

const Contact = () => {
  const shouldReduceMotion = useReducedMotion();

  const [formData, setFormData] = useState<ContactFormData>(initialFormState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [copiedLabel, setCopiedLabel] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const handleChange = (field: keyof ContactFormData, value: string) => {
    setFormData((current) => ({ ...current, [field]: value }));

    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }

    if (submitStatus) {
      setSubmitStatus(null);
    }
  };

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedLabel(label);
      toast.success(`${label} copied to clipboard`);
      window.setTimeout(() => setCopiedLabel(null), 2000);
    } catch {
      toast.error(`Unable to copy ${label}.`);
    }
  };

  const buildMailtoHref = () => {
    const subjectText = formData.subject.trim()
      ? `${formData.subject.trim()} — ${formData.name.trim() || "Portfolio Inquiry"}`
      : `Portfolio Contact — ${formData.name.trim() || "Recruiter Inquiry"}`;
    const bodyText = `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`;
    return `mailto:mdgmfaizy@gmail.com?subject=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (formData.honeypot.trim().length > 0) {
      return;
    }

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
    setSubmitting(true);
    setSubmitStatus(null);

    try {
      const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT || "/api/contact";
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: result.data.name,
          email: result.data.email,
          subject: result.data.subject,
          message: result.data.message,
          honeypot: formData.honeypot,
        }),
      });

      let payload: { message?: string; error?: string } = {};
      const contentType = response.headers.get("content-type") ?? "";
      if (contentType.includes("application/json")) {
        payload = (await response.json()) as { message?: string; error?: string };
      }

      if (!response.ok) {
        throw new Error(
          payload.error ||
            "Contact service is unavailable right now. Use the direct email option below.",
        );
      }

      setFormData(initialFormState);
      setSubmitStatus({
        type: "success",
        message:
          payload.message ||
          "Thank you! Your message has been sent. I usually respond within 24 hours.",
      });
      toast.success("Message delivered");
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Unable to send message right now. Please email mdgmfaizy@gmail.com directly.";
      setSubmitStatus({ type: "error", message });
      toast.error("Could not send via API");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden py-24 sm:py-28 lg:py-32"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-10 h-96 w-96 rounded-full bg-primary/[0.04] blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-primary/[0.04] blur-3xl" />
      </div>

      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column — Recruiter Info Card */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col justify-between rounded-2xl border border-border/70 bg-card/80 p-6 shadow-sm backdrop-blur-sm sm:p-8 lg:col-span-5"
          >
            <div>
              <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-primary">
                06 — Contact
              </p>

              <h2
                id="contact-heading"
                className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
              >
                Have a Project or Opportunity in{" "}
                <span className="bg-gradient-to-r from-primary via-primary-glow to-primary bg-clip-text text-transparent">
                  Mind?
                </span>
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Open to{" "}
                <span className="font-medium text-foreground">
                  Frontend (React.js / Next.js)
                </span>{" "}
                and{" "}
                <span className="font-medium text-foreground">
                  Full Stack (MERN)
                </span>{" "}
                opportunities. Reach out for interviews, technical screenings,
                or product builds.
              </p>

              <div className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                Open to Frontend &amp; Full Stack roles
              </div>

              {/* Contact Details */}
              <div className="mt-7 divide-y divide-border/60 border-y border-border/60">
                {contactDetails.map((item) => {
                  const Icon = item.icon;
                  const isCopied = copiedLabel === item.label;

                  return (
                    <div
                      key={item.label}
                      className="group flex items-center justify-between gap-3 py-3.5"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-border/70 bg-background/80 text-primary">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>

                        <div className="min-w-0">
                          <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                            {item.label}
                          </p>
                          {item.href ? (
                            <a
                              href={item.href}
                              className="block truncate text-sm font-medium text-foreground transition-colors hover:text-primary"
                            >
                              {item.value}
                            </a>
                          ) : (
                            <p className="truncate text-sm font-medium text-foreground">
                              {item.value}
                            </p>
                          )}
                        </div>
                      </div>

                      {item.copyable && (
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          onClick={() => handleCopy(item.label, item.value)}
                          aria-label={`Copy ${item.label}`}
                          className="h-8 shrink-0 gap-1.5 rounded-lg border-border/70 bg-background/70 px-2.5 text-xs"
                        >
                          {isCopied ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              Copy
                            </>
                          )}
                        </Button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="mt-7 space-y-4">
              <div className="grid grid-cols-2 gap-2.5">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between rounded-xl border border-border/70 bg-background/70 px-3.5 py-2.5 text-xs font-medium text-foreground transition-all hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
                        {social.label}
                      </span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-4">
                <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Clock className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  Replies within 24 hours
                </span>
                <a
                  href={RESUME_ASSET.pdfUrl}
                  download={RESUME_ASSET.pdfFilename}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Download Resume
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column — Interactive Form */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{
              duration: 0.45,
              delay: shouldReduceMotion ? 0 : 0.06,
            }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-border/70 bg-card/85 p-6 shadow-sm backdrop-blur-sm sm:p-8 lg:p-9"
            >
              {/* Hidden honeypot */}
              <div className="hidden" aria-hidden="true">
                <Label htmlFor="contact-website">Website</Label>
                <Input
                  id="contact-website"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.honeypot}
                  onChange={(e) => handleChange("honeypot", e.target.value)}
                />
              </div>

              <div className="mb-6">
                <h3 className="text-xl font-semibold tracking-tight text-foreground">
                  Send a message
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Select a quick topic or enter your details directly below.
                </p>
              </div>

              {/* Quick Topic Pills */}
              <div className="mb-6">
                <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Quick Topic
                </p>
                <div className="flex flex-wrap gap-2">
                  {quickTopics.map((topic) => {
                    const selected = formData.subject === topic;
                    return (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => handleChange("subject", topic)}
                        aria-pressed={selected}
                        className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                          selected
                            ? "border-primary bg-primary/15 text-primary"
                            : "border-border/70 bg-background/60 text-muted-foreground hover:border-primary/40 hover:text-foreground"
                        }`}
                      >
                        {topic}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Name & Email */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-sm font-medium">
                    Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    placeholder="Recruiter or hiring manager name"
                    maxLength={100}
                    autoComplete="name"
                    disabled={submitting}
                    className={`h-11 bg-background/60 ${
                      errors.name ? "border-destructive focus-visible:ring-destructive" : ""
                    }`}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                  />
                  {errors.name && (
                    <p id="name-error" className="text-xs text-destructive">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-medium">
                    Email <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    placeholder="you@company.com"
                    maxLength={255}
                    autoComplete="email"
                    disabled={submitting}
                    className={`h-11 bg-background/60 ${
                      errors.email ? "border-destructive focus-visible:ring-destructive" : ""
                    }`}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                  />
                  {errors.email && (
                    <p id="email-error" className="text-xs text-destructive">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div className="mt-4 space-y-2">
                <Label htmlFor="subject" className="text-sm font-medium">
                  Subject <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={(e) => handleChange("subject", e.target.value)}
                  placeholder="Frontend Developer / Full Stack Role"
                  maxLength={150}
                  disabled={submitting}
                  className={`h-11 bg-background/60 ${
                    errors.subject ? "border-destructive focus-visible:ring-destructive" : ""
                  }`}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? "subject-error" : undefined}
                />
                {errors.subject && (
                  <p id="subject-error" className="text-xs text-destructive">
                    {errors.subject}
                  </p>
                )}
              </div>

              {/* Message */}
              <div className="mt-4 space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="message" className="text-sm font-medium">
                    Message <span className="text-destructive">*</span>
                  </Label>
                  <span
                    className={`font-mono text-[11px] ${
                      formData.message.length > 1350
                        ? "text-amber-500"
                        : "text-muted-foreground"
                    }`}
                  >
                    {formData.message.length}/1500
                  </span>
                </div>

                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                  placeholder="Share role details, location, or project requirements..."
                  rows={5}
                  maxLength={1500}
                  disabled={submitting}
                  className={`resize-none bg-background/60 ${
                    errors.message ? "border-destructive focus-visible:ring-destructive" : ""
                  }`}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "message-error" : undefined}
                />

                {errors.message && (
                  <p id="message-error" className="text-xs text-destructive">
                    {errors.message}
                  </p>
                )}
              </div>

              {submitStatus && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`mt-5 flex items-start gap-2.5 rounded-xl border p-3.5 text-xs sm:text-sm ${
                    submitStatus.type === "success"
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                      : "border-destructive/40 bg-destructive/10 text-destructive"
                  }`}
                >
                  {submitStatus.type === "success" ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                  <div className="space-y-1">
                    <p>{submitStatus.message}</p>
                    {submitStatus.type === "error" && (
                      <a
                        href={buildMailtoHref()}
                        className="inline-block font-medium underline underline-offset-4"
                      >
                        Open prepared email to mdgmfaizy@gmail.com
                      </a>
                    )}
                  </div>
                </div>
              )}

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <a
                  href={buildMailtoHref()}
                  className="text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                >
                  Prefer your email app? Send directly
                </a>

                <Button
                  type="submit"
                  size="lg"
                  disabled={submitting}
                  className="w-full rounded-full border-0 bg-gradient-primary px-8 text-primary-foreground shadow-sm transition-all hover:opacity-95 hover:shadow-md sm:w-auto"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4" aria-hidden="true" />
                      Send Message
                    </>
                  )}
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

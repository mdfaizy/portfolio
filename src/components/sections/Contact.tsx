import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { z } from "zod";
import { toast } from "sonner";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { profile } from "@/data/portfolio";

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(100, "Name cannot exceed 100 characters."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(255, "Email cannot exceed 255 characters."),
  subject: z
    .string()
    .trim()
    .min(3, "Please enter a subject (at least 3 characters).")
    .max(150, "Subject cannot exceed 150 characters."),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters.")
    .max(2000, "Message cannot exceed 2000 characters."),
  honeypot: z.string().max(0).optional(),
});

type ContactFormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
  honeypot: string;
};

type FormErrors = Partial<Record<keyof ContactFormState, string>>;

const initialFormState: ContactFormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
  honeypot: "",
};

const Contact = () => {
  const shouldReduceMotion = useReducedMotion();
  const [formData, setFormData] = useState<ContactFormState>(initialFormState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      toast.success("Email copied to clipboard");
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      toast.error(`Copy failed. Email: ${profile.email}`);
    }
  };

  const handleChange = (field: keyof ContactFormState, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitStatus) {
      setSubmitStatus(null);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Spam honeypot guard
    if (formData.honeypot.trim().length > 0) {
      return;
    }

    const parsed = contactSchema.safeParse(formData);
    if (!parsed.success) {
      const nextErrors: FormErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof ContactFormState;
        if (!nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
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
          name: parsed.data.name,
          email: parsed.data.email,
          subject: parsed.data.subject,
          message: parsed.data.message,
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
            "Unable to deliver message right now. Please email mdgmfaizy@gmail.com directly.",
        );
      }

      setFormData(initialFormState);
      const successMsg =
        payload.message || "Thank you! Your message has been sent successfully.";
      setSubmitStatus({ type: "success", message: successMsg });
      toast.success("Message sent");
    } catch (err) {
      const errorMsg =
        err instanceof Error
          ? err.message
          : "Unable to send message right now. Please email mdgmfaizy@gmail.com directly.";
      setSubmitStatus({ type: "error", message: errorMsg });
      toast.error("Message could not be delivered");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-border/60 bg-surface/40 py-20 sm:py-24 lg:py-28"
    >
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.45 }}
          className="mb-12 max-w-2xl"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
            05 / Contact
          </p>
          <h2
            id="contact-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Have a Project or Opportunity in Mind?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Open to Frontend Developer and Full Stack Developer roles in Noida,
            Delhi NCR, Gurgaon, and Remote. Feel free to reach out directly or
            send a message below.
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-8">
          {/* Left — Direct Contact & Links */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col justify-between rounded-2xl border border-border/80 bg-card/85 p-6 sm:p-8"
          >
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-foreground">
                  Direct Contact
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Fastest way to reach me for interviews or project inquiries.
                </p>
              </div>

              {/* Email with one-click copy */}
              <div className="rounded-xl border border-border/80 bg-surface/70 p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Email Address
                </p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-primary"
                  >
                    <Mail className="h-4 w-4 text-primary" aria-hidden="true" />
                    <span>{profile.email}</span>
                  </a>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="h-8 gap-1.5 border-border/80 bg-card text-xs"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </Button>
                </div>
              </div>

              {/* Locations */}
              <div className="rounded-xl border border-border/80 bg-surface/70 p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Target Locations
                </p>
                <p className="mt-2 inline-flex items-center gap-2 text-sm text-foreground">
                  <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
                  {profile.locations.join(" · ")}
                </p>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-8 border-t border-border/60 pt-6">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                Professional Profiles
              </p>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-border/80 bg-surface/70 px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary/45 hover:text-primary"
                >
                  <span className="inline-flex items-center gap-2">
                    <Linkedin className="h-4 w-4 text-primary" aria-hidden="true" />
                    LinkedIn
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-border/80 bg-surface/70 px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary/45 hover:text-primary"
                >
                  <span className="inline-flex items-center gap-2">
                    <Github className="h-4 w-4 text-primary" aria-hidden="true" />
                    GitHub
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right — Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45, delay: shouldReduceMotion ? 0 : 0.06 }}
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-border/80 bg-card/85 p-6 sm:p-8"
            >
              {/* Hidden honeypot field for spam protection */}
              <div className="hidden" aria-hidden="true">
                <Label htmlFor="contact-company-website">Company Website</Label>
                <Input
                  id="contact-company-website"
                  name="companyWebsite"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.honeypot}
                  onChange={(e) => handleChange("honeypot", e.target.value)}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="contact-name">Name</Label>
                  <Input
                    id="contact-name"
                    name="name"
                    value={formData.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    placeholder="Your name"
                    autoComplete="name"
                    maxLength={100}
                    disabled={submitting}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    className="bg-surface/70"
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="text-xs text-destructive">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contact-email">Email</Label>
                  <Input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    placeholder="you@company.com"
                    autoComplete="email"
                    maxLength={255}
                    disabled={submitting}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    className="bg-surface/70"
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="text-xs text-destructive">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4 space-y-2">
                <Label htmlFor="contact-subject">Subject</Label>
                <Input
                  id="contact-subject"
                  name="subject"
                  value={formData.subject}
                  onChange={(e) => handleChange("subject", e.target.value)}
                  placeholder="Frontend / Full Stack Developer Opportunity"
                  maxLength={150}
                  disabled={submitting}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? "contact-subject-error" : undefined}
                  className="bg-surface/70"
                />
                {errors.subject && (
                  <p id="contact-subject-error" className="text-xs text-destructive">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-4 space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="contact-message">Message</Label>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {formData.message.length}/2000
                  </span>
                </div>
                <Textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                  placeholder="Share details about the role, team, or project..."
                  maxLength={2000}
                  disabled={submitting}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  className="bg-surface/70"
                />
                {errors.message && (
                  <p id="contact-message-error" className="text-xs text-destructive">
                    {errors.message}
                  </p>
                )}
              </div>

              {submitStatus && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`mt-4 flex items-start gap-2.5 rounded-xl border p-3.5 text-sm ${
                    submitStatus.type === "success"
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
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
                        href={`mailto:${profile.email}?subject=${encodeURIComponent(
                          formData.subject || "Portfolio Inquiry",
                        )}`}
                        className="inline-block font-medium underline underline-offset-4"
                      >
                        Email {profile.email} directly
                      </a>
                    )}
                  </div>
                </div>
              )}

              <Button
                type="submit"
                size="lg"
                disabled={submitting}
                className="mt-6 w-full gap-2"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Sending Message...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Send Message
                  </>
                )}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

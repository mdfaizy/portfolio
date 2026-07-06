import { motion } from "framer-motion";
import { z } from "zod";
import { Github, Linkedin, Mail, Send, Phone,  MapPin, } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";


const Contact = () => {
  

  return (
    <section id="contact" className="relative py-24 sm:py-32 bg-gradient-mesh">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <p className="font-mono text-xs uppercase tracking-widest text-primary mb-3">
              06 — Contact
            </p>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
              Let's Work <span className="text-gradient">Together</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-8">
  I'm actively looking for Frontend, Backend and Full Stack Developer
  opportunities.

  Whether you have a full-time role, freelance project, internship or
  collaboration opportunity, feel free to get in touch.

  I'd be happy to discuss how I can contribute to your team.
</p>
<div className="mb-8">
    <span className="inline-flex items-center rounded-full bg-green-500/10 border border-green-500/20 px-4 py-2 text-sm font-medium text-green-500">
      🟢 Available for Frontend • Backend • Full Stack Roles
    </span>
  </div>
            <div className="grid sm:grid-cols-2 gap-4">
            {[
  {
    icon: Mail,
    label: "mdgmfaizy@gmail.com",
    href: "mailto:mdgmfaizy@gmail.com",
  },
  {
    icon: Phone,
    label: "+91 7254065338",
    href: "tel:+917254065338",
  },
  {
    icon: Linkedin,
    label: "LinkedIn Profile",
    href: "https://linkedin.com/in/mdgmfaizy2002",
  },
  {
    icon: Github,
    label: "GitHub Portfolio",
    href: "https://github.com/mdfaizy",
  },
  {
    icon: MapPin,
    label: "New Delhi, Okhla, India",
    href: "#",
  },
].map(({ icon: Icon, label, href }) => (
  <a
    key={label}
    href={href}
    target={href.startsWith("http") ? "_blank" : undefined}
    rel="noreferrer"
    className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border/50 hover:border-primary hover:shadow-lg transition-all"
  >
    <span className="h-10 w-10 grid place-items-center rounded-lg bg-gradient-primary">
      <Icon className="h-5 w-5 text-primary-foreground" />
    </span>

    <span className="text-sm font-medium">{label}</span>
  </a>
))}
            </div>
          </motion.div>

          

          <motion.form
            
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-2xl p-6 sm:p-8 bg-card border border-border/50 shadow-card space-y-4"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" name="name" placeholder="Your name" maxLength={100} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" type="email" placeholder="you@email.com" maxLength={255} required />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                name="message"
                placeholder="Tell me about your project..."
                rows={5}
                maxLength={1000}
                required
              />
            </div>
            <Button
              type="submit"
             
              className="w-full bg-gradient-primary text-primary-foreground shadow-elegant hover:shadow-glow transition-smooth border-0"
            >
              {(<><Send className="h-4 w-4 mr-1" /> Send Message</>)}
            </Button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
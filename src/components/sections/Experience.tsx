import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const items = [
  {
    role: "Full Stack MERN Developer",
    company: "Magarita Tech",
    period: "Nov 2024 – Present",
    points: [
      "Developed and maintained production-ready E-Commerce platforms using React.js, Next.js, TypeScript, Node.js, Express.js, MongoDB and MySQL.",
      "Built a comprehensive School ERP SaaS platform with modules for student management, admissions, attendance, fees, examinations and role-based access control.",
      "Developed responsive Corporate Websites and Service Booking Platforms with modern UI/UX and SEO optimization.",
      "Integrated REST APIs, JWT Authentication, AWS S3 image uploads, payment workflows and secure backend services.",
      "Implemented product management, shopping cart, wishlist, order management, user authentication and admin dashboards for E-Commerce applications.",
      "Optimized application performance, reusable components and API response time while collaborating with cross-functional teams using Git.",
    ],
  },
  {
    role: "Full Stack Developer Intern",
    company: "SS Infotech",
    period: "Mar 2024 – Sep 2024",
    points: [
      "Developed responsive web applications using React.js, Next.js, TypeScript and Tailwind CSS.",
      "Integrated REST APIs and worked with MongoDB and MySQL databases.",
      "Created reusable UI components and optimized responsive layouts across desktop and mobile devices.",
      "Collaborated with senior developers to deliver production-ready business applications.",
    ],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-16"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-primary mb-3">
            03 — Experience
          </p>
         <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
  Professional <span className="text-gradient">Experience</span>
</h2>
<p className="text-lg text-muted-foreground">
  1.8+ years of professional experience developing modern frontend,
  backend and full stack applications for real-world business solutions.
</p>
        </motion.div>

        <div className="relative max-w-3xl">
          {/* Timeline line */}
          <div className="absolute left-5 top-2 bottom-2 w-px bg-gradient-to-b from-primary/60 via-border to-transparent" />

          <div className="space-y-10">
            {items.map((it, i) => (
              <motion.div
                key={it.company}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative pl-16"
              >
                <div className="absolute left-0 top-0 h-10 w-10 rounded-full bg-gradient-primary grid place-items-center shadow-elegant ring-4 ring-background">
                  <Briefcase className="h-4 w-4 text-primary-foreground" />
                </div>
                <div className="rounded-2xl p-6 bg-card border border-border/50 shadow-card hover:-translate-y-2 hover:border-primary hover:shadow-2xl transition-all duration-300">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                    <h3 className="text-lg font-semibold">
                      {it.role}
                      <span className="text-muted-foreground font-normal"> · {it.company}</span>
                    </h3>
                    <span className="font-mono text-xs text-muted-foreground">{it.period}</span>
                  </div>
                  <ul className="space-y-1.5 text-sm text-muted-foreground">
                    {it.points.map((p) => (
                      <li key={p} className="flex gap-2">
                        <span className="text-primary mt-1">✔</span>
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
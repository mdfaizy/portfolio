import { motion } from "framer-motion";
import { Code2, Rocket, Layers } from "lucide-react";

const stats = [
  {
    value: "1.8+",
    label: "Years Experience",
  },
  {
    value: "10+",
    label: "Projects Completed",
  },
  {
    value: "15+",
    label: "Technologies",
  },
];

const pillars = [
  {
    icon: Code2,
    title: "Frontend Development",
    body: "Building responsive, modern and interactive web applications using React.js, Next.js, TypeScript, Tailwind CSS and Redux Toolkit.",
  },
  {
    icon: Layers,
    title: "Backend Development",
    body: "Developing scalable REST APIs, authentication systems and business logic using Node.js, Express.js, MongoDB and MySQL.",
  },
  {
    icon: Rocket,
    title: "Deployment & Optimization",
    body: "Deploying production-ready applications with Git, AWS S3, VPS, Vercel and optimizing performance for better user experience.",
  },
];

const About = () => {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-16"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-primary mb-3">
            01 — About
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
  About <span className="text-gradient">Me</span>
</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
  I am a <span className="font-semibold text-foreground">Frontend, Backend and Full Stack MERN Developer</span>
  with <span className="font-semibold text-primary">1.8+ years</span> of professional experience building
  scalable, responsive and production-ready web applications.

  <br /><br />

  My expertise includes <strong>React.js, Next.js, TypeScript, JavaScript,
  Node.js, Express.js, MongoDB, MySQL, Redux Toolkit, Tailwind CSS,
  REST APIs, JWT Authentication and AWS S3</strong>.

  <br /><br />

  I have worked on <strong>School ERP SaaS, E-Commerce Platforms,
  Corporate Websites, Doctor Service Platforms and Admin Dashboards</strong>,
  delivering secure, high-performance and user-friendly applications.

  <br /><br />

  I am passionate about writing clean, maintainable code and continuously
  learning modern technologies to build real-world business solutions.
</p>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-4 mb-12">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-2xl p-6 bg-gradient-card border border-border/50 shadow-card"
            >
              <div className="text-3xl sm:text-4xl font-bold text-gradient mb-1">{s.value}</div>
              <div className="text-sm text-muted-foreground">{s.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group rounded-2xl p-6 bg-card border border-border/50 hover:border-primary/40 hover:shadow-elegant transition-smooth"
            >
              <div className="h-11 w-11 rounded-xl bg-gradient-primary grid place-items-center mb-4 shadow-elegant">
                <p.icon className="h-5 w-5 text-primary-foreground" />
              </div>
              <h3 className="font-semibold text-lg mb-1.5">{p.title}</h3>
              <p className="text-sm text-muted-foreground">{p.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
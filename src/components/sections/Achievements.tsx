import { motion } from "framer-motion";
import { Award, Code2, Database } from "lucide-react";

const items = [
  {
    icon: Code2,
    title: "Production Web Applications",
    body: "Successfully developed and delivered School ERP SaaS, E-Commerce Platforms, Corporate Websites and Service Booking applications using the MERN stack.",
  },
  {
    icon: Database,
    title: "Full Stack Development",
    body: "Built scalable REST APIs, JWT Authentication, Role-Based Access Control, MongoDB/MySQL integration and responsive admin dashboards.",
  },
  {
    icon: Award,
    title: "Modern Tech Stack",
    body: "Hands-on experience with React.js, Next.js, TypeScript, Node.js, Express.js, MongoDB, MySQL, Redux Toolkit, Tailwind CSS, AWS S3 and Git.",
  },
];

const Achievements = () => {
  return (
    <section id="achievements" className="relative py-24 sm:py-32">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-16"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-primary mb-3">
            05 — Achievements
          </p>
         <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
  Professional <span className="text-gradient">Highlights</span>
</h2>
<p className="mt-5 text-lg text-muted-foreground">
  Highlights from the real-world projects and technologies I have worked with as a
  Frontend, Backend and Full Stack MERN Developer.
</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-4">
          {items.map((it, i) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative rounded-2xl p-6 bg-gradient-card border border-border/50 shadow-card overflow-hidden"
            >
              <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full bg-primary/10 blur-2xl" />
              <div className="relative">
                <div className="h-11 w-11 rounded-xl bg-gradient-primary grid place-items-center mb-4 shadow-elegant">
                  <it.icon className="h-5 w-5 text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-lg mb-1.5">{it.title}</h3>
                <p className="text-sm text-muted-foreground">{it.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
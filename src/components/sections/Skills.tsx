import { motion } from "framer-motion";
import {
  Monitor,
  Server,
  Database,
  Wrench,
} from "lucide-react";
const groups = [
  {
    icon: Monitor,
    title: "Frontend",
    items: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Bootstrap",
      "Redux Toolkit",
      "Framer Motion",
    ],
  },
  {
    title: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT Authentication",
      "Role-Based Access Control",
      "API Integration",
      "Multer",
    ],
  },
  {
    title: "Database",
    items: [
      "MongoDB",
      "Mongoose",
      "MySQL",
      "Prisma",
      "TypeORM",
    ],
  },
  {
    title: "Tools & Deployment",
    items: [
      "Git",
      "GitHub",
      "Postman",
      "AWS S3",
      "Cloudinary",
      "Vercel",
      "VPS",
      "Nginx",
      "PM2",
      "VS Code",
    ],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="relative py-24 sm:py-32 bg-gradient-mesh">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-16"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-primary mb-3">
            02 — Skills
          </p>
         <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
  Technical <span className="text-gradient">Skills</span>
</h2>
        <p className="text-lg text-muted-foreground">
  My technical toolkit includes modern frontend, backend, database and deployment technologies used to build scalable, secure and production-ready web applications.
</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {groups.map((g, i) => (
            <motion.div
              key={g.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-2xl p-6 bg-card border border-border/50 shadow-card hover:-translate-y-2 hover:border-primary hover:shadow-2xl transition-all duration-300"
              // className="rounded-2xl p-6 bg-card border border-border/50 shadow-card hover:shadow-elegant hover:-translate-y-1 transition-smooth"
            >
              <h3 className="text-sm font-mono uppercase tracking-wider text-muted-foreground mb-4">
                {g.title}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <li
                    key={item}
                    className="px-3 py-2 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20 hover:bg-primary hover:text-white transition-all duration-300 cursor-default"
                    // className="px-3 py-1.5 rounded-full text-xs font-medium bg-secondary text-secondary-foreground border border-border/50"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
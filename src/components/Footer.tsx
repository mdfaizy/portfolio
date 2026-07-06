import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border/50 bg-background">
      <div className="container py-10">

        {/* Top */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">

          <div>
            <h3 className="text-2xl font-bold text-gradient">
              MD Gul Moajjam Faizy
            </h3>

            <p className="mt-2 max-w-md text-sm text-muted-foreground">
              Frontend & Full Stack MERN Developer passionate about building
              modern, scalable and high-performance web applications.
            </p>
          </div>

          <div className="flex gap-4">

            <a
              href="https://github.com/mdfaizy"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border p-3 hover:bg-primary hover:text-white transition"
            >
              <Github size={18} />
            </a>

            <a
              href="https://linkedin.com/in/mdgmfaizy2002"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border p-3 hover:bg-primary hover:text-white transition"
            >
              <Linkedin size={18} />
            </a>

            <a
              href="mailto:mdgmfaizy@gmail.com"
              className="rounded-full border p-3 hover:bg-primary hover:text-white transition"
            >
              <Mail size={18} />
            </a>

          </div>

        </div>

        {/* Divider */}

        <div className="my-8 border-t border-border/40"></div>

        {/* Bottom */}

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">

          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()}{" "}
            <span className="font-semibold text-foreground">
              MD Gul Moajjam Faizy
            </span>
            . All Rights Reserved.
          </p>

          <div className="flex items-center gap-6">

            <a
              href="#home"
              className="flex items-center gap-2 text-sm hover:text-primary transition"
            >
              Back to Top
              <ArrowUp size={16} />
            </a>

          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
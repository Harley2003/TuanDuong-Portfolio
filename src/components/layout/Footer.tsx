import { Github, Linkedin, Mail } from "lucide-react";
import { Logo } from "@/components/common";

export default function Footer() {
  return (
    <footer className="w-full border-t border-border bg-background py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2.5">
          <div className="w-6 h-6">
            <Logo />
          </div>
          <p className="text-xs font-mono text-muted-foreground">
            &copy; {new Date().getFullYear()} Harley · Built with Next.js &amp; Tailwind CSS
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="https://github.com/Harley2003"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors"
            aria-label="GitHub"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href="https://linkedin.com/in/tuanduong-dev"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href="mailto:nguyenkimtuanduong@gmail.com"
            className="text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Email"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}

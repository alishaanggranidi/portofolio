import { Link } from "react-router-dom";
import { Github, Linkedin, Mail, Instagram} from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-24 bg-white/45 border-t border-white/80">
      <div className="px-6 md:px-16 lg:px-24 py-12 grid md:grid-cols-3 gap-8 text-sm">

        {/* Left */}
        <div>
          <h3 className="font-semibold text-base">
            Alisha Anggranidi Salsabila
          </h3>
          <p className="mt-2 text-ink/75">
            Building thoughtful and scalable AI systems
          </p>
        </div>

        {/* Middle */}
        <div>
          <h4 className="font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/projects">Projects</Link></li>
            <li><Link to="/experience">Experience</Link></li>
            <li><Link to="/ask-ai">Ask AI</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Right */}
        <div>
          <h4 className="font-semibold mb-3">Connect</h4>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/alishaanggranidi"
              aria-label="GitHub"
              target="_blank"
              className="hover:text-[#B5175A]"
            >
              <Github size={20} />
            </a>
            <a
              href="https://linkedin.com/in/alishaanggranidi"
              aria-label="LinkedIn"
              target="_blank"
              className="hover:text-[#B5175A]"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="mailto:anggranidi@gmail.com"
              aria-label="Email"
              className="hover:text-[#B5175A]"
            >
              <Mail size={20} />
            </a>
            <a
              href="https://instagram.com/anggranidi"
              aria-label="Instagram"
              target="_blank"
              className="hover:text-[#B5175A]"
            >
              <Instagram size={20} />
            </a>
          </div>
        </div>
      </div>

      <div className="text-center text-xs text-ink/70 py-6 border-t border-white/80">
        © {new Date().getFullYear()} Designed & developed by Alisha with React and Tailwind CSS 
      </div>
    </footer>
  );
}

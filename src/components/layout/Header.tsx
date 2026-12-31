import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

const links = [
  { name: "Projects", href: "/projects" },
  { name: "Experience", href: "/experience" },
  { name: "Education", href: "/education" },
  { name: "Skills", href: "/skills" },
  { name: "Ask AI", href: "/ask-ai" },
  { name: "Contact", href: "/contact" },
];
const CV = "/pdf/Alisha_Anggranidi_Salsabila_CV.pdf";

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-3 z-50 mx-3 md:mx-8 lg:mx-16">
      <div className="glass glass-bar rounded-2xl">
        <div className="flex items-center justify-between pl-5 pr-2.5 py-2.5">
          <Link to="/" className="font-bold hover:text-pink-accent transition-colors">Alisha Anggranidi</Link>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Main">
            {links.map(({ name, href }) => {
              const active = pathname.startsWith(href);
              return (
                <Link key={href} to={href} aria-current={active ? "page" : undefined}
                  className={`px-3.5 py-2 rounded-xl text-sm font-medium transition-colors ${
                    active ? "bg-white/85 text-pink-accent" : "text-ink/80 hover:text-pink-accent"
                  }`}>
                  {name}
                </Link>
              );
            })}
            <a href={CV} target="_blank" rel="noopener noreferrer"
              className="ml-2 rounded-xl bg-pink-accent text-white px-4 py-2.5 text-sm font-semibold hover:bg-ink transition-colors">
              Download CV
            </a>
          </nav>

          <button type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}
            onClick={() => setOpen(!open)} className="lg:hidden p-2.5">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {open && (
          <nav className="lg:hidden border-t border-white/80 bg-white/70 rounded-b-2xl p-3" aria-label="Main">
            {links.map(({ name, href }) => (
              <Link key={href} to={href} onClick={() => setOpen(false)}
                className={`block px-3 py-3 rounded-xl font-semibold ${pathname.startsWith(href) ? "text-pink-accent" : ""}`}>
                {name}
              </Link>
            ))}
            <a href={CV} target="_blank" rel="noopener noreferrer"
              className="mt-2 block text-center rounded-xl bg-pink-accent text-white px-4 py-3 font-semibold">
              Download CV
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}

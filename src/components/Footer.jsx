import { useLocation, useNavigate } from "react-router-dom";
import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "../data/profile";

const FOOTER_LINKS = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Projects", id: "projects" },
  { label: "Skills", id: "skills" },
  { label: "Contact", id: "contact" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const location = useLocation();
  const navigate = useNavigate();

  const handleNav = (id) => {
    if (location.pathname !== "/") {
      navigate("/", { state: { scrollTo: id } });
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <footer className="border-t border-slate-800/80 bg-[#040610]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          {/* Identity */}
          <div className="space-y-2 max-w-md">
            <div className="text-lg font-bold tracking-tight text-white">
              {profile.fullName}
            </div>
            <div className="text-sm font-medium text-cyan-400">
              {profile.roleLabel}
            </div>
            <p className="text-sm text-slate-400">
              {profile.footer.tagline}
            </p>
          </div>

          {/* Navigation Links */}
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.id}
                href={`/#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(link.id);
                }}
                className="text-sm text-slate-400 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            <a
              href={profile.social.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title={`GitHub: ${profile.social.githubUsername}`}
              className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-300 hover:text-white hover:border-blue-500/40 transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>

            {profile.social.linkedinUrl ? (
              <a
                href={profile.social.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title={`LinkedIn: ${profile.social.linkedinUsername}`}
                className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-300 hover:text-white hover:border-blue-500/40 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => handleNav("contact")}
                aria-label={`LinkedIn handle ${profile.social.linkedinUsername}`}
                title={`LinkedIn: ${profile.social.linkedinUsername}`}
                className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-300 hover:text-white hover:border-blue-500/40 transition-colors cursor-pointer"
              >
                <Linkedin className="w-4 h-4" />
              </button>
            )}

            <a
              href={`mailto:${profile.contact.email}`}
              aria-label="Email"
              title={profile.contact.email}
              className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-300 hover:text-white hover:border-blue-500/40 transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            &copy; {currentYear} {profile.fullName}. All rights reserved.
          </p>
          <p className="font-mono">
            Built with React, Tailwind CSS &amp; Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}


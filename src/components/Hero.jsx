import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Send,
  Check,
} from "lucide-react";
import { profile } from "../data/profile";

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [copiedNotice, setCopiedNotice] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.alternativeRoles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleLinkedInFallback = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(profile.social.linkedinUsername).catch(() => {});
    }
    setCopiedNotice(`LinkedIn handle "${profile.social.linkedinUsername}" copied`);
    setTimeout(() => setCopiedNotice(""), 3000);
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 sm:pt-28 sm:pb-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-card text-xs font-mono tracking-[0.18em] text-cyan-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
              </span>
              <span>{profile.heroGreeting}</span>
            </div>

            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white">
                {profile.fullName}
              </h1>

              {/* Animated Role */}
              <div className="mt-3 h-9 sm:h-10 flex items-center gap-2 text-xl sm:text-2xl font-semibold">
                <span className="text-slate-400 font-mono text-base sm:text-lg">
                  &gt;_
                </span>
                <div className="relative overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={profile.alternativeRoles[roleIndex]}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.28 }}
                      className="inline-block bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent"
                    >
                      {profile.alternativeRoles[roleIndex]}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>
            </div>

            <p className="text-lg sm:text-xl font-medium text-slate-200 leading-relaxed max-w-2xl">
              {profile.tagline}
            </p>

            <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-2xl">
              {profile.supportingDescription}
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => scrollTo("projects")}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 shadow-lg shadow-blue-600/25 hover:-translate-y-0.5 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={profile.resume.url}
                download={profile.resume.fileName}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-slate-100 glass-card hover:border-blue-400/50 hover:bg-slate-800/70 hover:-translate-y-0.5 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <Download className="w-4 h-4 text-cyan-400" />
                <span>Download Resume</span>
              </a>

              <button
                type="button"
                onClick={() => scrollTo("contact")}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-purple-200 border border-purple-500/35 bg-purple-500/10 hover:bg-purple-500/20 hover:border-purple-400/60 hover:-translate-y-0.5 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
              >
                <Send className="w-4 h-4 text-purple-300" />
                <span>Hire Me</span>
              </button>
            </div>

            {/* Social Icons */}
            <div className="flex flex-wrap items-center gap-3 pt-3">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-500 mr-1">
                Connect:
              </span>

              <a
                href={profile.social.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                title={`GitHub: ${profile.social.githubUsername}`}
                className="p-2.5 rounded-xl glass-card text-slate-300 hover:text-white hover:border-blue-400/40 transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>

              {profile.social.linkedinUrl ? (
                <a
                  href={profile.social.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  title={`LinkedIn: ${profile.social.linkedinUsername}`}
                  className="p-2.5 rounded-xl glass-card text-slate-300 hover:text-white hover:border-blue-400/40 transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={handleLinkedInFallback}
                  aria-label={`Copy LinkedIn username ${profile.social.linkedinUsername}`}
                  title={`LinkedIn handle: ${profile.social.linkedinUsername} (click to copy)`}
                  className="p-2.5 rounded-xl glass-card text-slate-300 hover:text-white hover:border-blue-400/40 transition-colors cursor-pointer"
                >
                  <Linkedin className="w-4 h-4" />
                </button>
              )}

              <a
                href={`mailto:${profile.contact.email}`}
                aria-label="Send email"
                title={profile.contact.email}
                className="p-2.5 rounded-xl glass-card text-slate-300 hover:text-white hover:border-blue-400/40 transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>

              {copiedNotice && (
                <span className="inline-flex items-center gap-1.5 text-xs text-cyan-300 bg-cyan-500/10 border border-cyan-500/25 px-2.5 py-1 rounded-lg">
                  <Check className="w-3.5 h-3.5" />
                  {copiedNotice}
                </span>
              )}
            </div>
          </motion.div>

          {/* Right Visual: Profile Card + Floating Tech Badges */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-5 relative flex justify-center"
          >
            {/* Gradient glow */}
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-full bg-gradient-to-tr from-blue-600/25 via-cyan-500/20 to-purple-600/25 blur-3xl opacity-75 pointer-events-none"
            />

            <div className="relative w-full max-w-md glass-card rounded-3xl p-6 sm:p-7 border border-slate-700/50 shadow-2xl">
              {/* Profile Photo Placeholder / Avatar */}
              <div className="relative mx-auto w-44 h-44 sm:w-52 sm:h-52 rounded-2xl overflow-hidden border border-slate-700/60 bg-gradient-to-br from-[#0D162F] via-[#0B1225] to-[#141432] flex items-center justify-center shadow-inner">
                {profile.avatarUrl ? (
                  <img
                    src={profile.avatarUrl}
                    alt={profile.displayName}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-center p-4">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500/25 via-cyan-400/20 to-purple-500/25 border border-cyan-400/30 flex items-center justify-center mb-3">
                      <span className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent">
                        AK
                      </span>
                    </div>
                    <span className="text-xs font-mono text-slate-400">
                      {profile.roleLabel}
                    </span>
                    <span className="text-[11px] font-mono text-slate-500 mt-0.5">
                      {profile.contact.location}
                    </span>
                  </div>
                )}
              </div>

              {/* Reserved empty space for future additions */}
              <div
                aria-hidden="true"
                className="mt-6 min-h-[104px] rounded-xl border border-dashed border-slate-800/70 bg-[#060A17]/35"
              />

              {/* Floating Technology Badges */}
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                {profile.floatingBadges.map((badge, index) => (
                  <motion.span
                    key={badge}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 + index * 0.08 }}
                    className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-slate-900/90 text-cyan-300 border border-slate-700/80 shadow-sm"
                  >
                    {badge}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}


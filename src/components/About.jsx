import { motion } from "framer-motion";
import { CheckCircle2, MapPin, Mail, GraduationCap, Briefcase, User, Download } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { profile } from "../data/profile";

export default function About() {
  const infoRows = [
    { label: "Name", value: profile.infoCard.name, icon: User },
    { label: "Role", value: profile.infoCard.role, icon: Briefcase },
    { label: "Location", value: profile.infoCard.location, icon: MapPin },
    { label: "Degree", value: profile.infoCard.degree, icon: GraduationCap },
    { label: "Graduation", value: profile.infoCard.graduation, icon: GraduationCap },
    { label: "Email", value: profile.infoCard.email, icon: Mail, href: `mailto:${profile.infoCard.email}` },
  ];

  return (
    <section id="about" className="py-20 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Profile Overview"
          title="About Me"
          subtitle={profile.summary}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Narrative + Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8 space-y-6"
          >
            <div className="space-y-4 text-slate-300 leading-relaxed text-base">
              {profile.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-800/80">
              <h3 className="text-sm font-mono uppercase tracking-wider text-cyan-400 mb-4">
                Core Engineering Focus
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {profile.aboutHighlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-300"
                  >
                    <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right Column: Professional Info Card */}
          <motion.aside
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-5 glass-card rounded-2xl p-6 sm:p-8 border border-slate-700/50"
          >
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800/80">
              <div>
                <h3 className="text-lg font-semibold text-white">
                  Developer Profile
                </h3>
                <p className="text-xs font-mono text-slate-400 mt-0.5">
                  Quick Reference Details
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-blue-500/15 text-blue-300 border border-blue-500/30">
                Available
              </span>
            </div>

            <dl className="space-y-4">
              {infoRows.map((row) => {
                const Icon = row.icon;
                return (
                  <div
                    key={row.label}
                    className="flex items-start gap-3 text-sm"
                  >
                    <div className="p-2 rounded-lg bg-slate-900/90 border border-slate-800 text-cyan-400 shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <dt className="text-xs font-mono uppercase tracking-wider text-slate-500">
                        {row.label}
                      </dt>
                      <dd className="text-slate-200 font-medium break-words mt-0.5">
                        {row.href ? (
                          <a
                            href={row.href}
                            className="hover:text-cyan-300 transition-colors"
                          >
                            {row.value}
                          </a>
                        ) : (
                          row.value
                        )}
                      </dd>
                    </div>
                  </div>
                );
              })}
            </dl>

            <div className="mt-6 pt-5 border-t border-slate-800/80">
              <a
                href={profile.resume.url}
                download={profile.resume.fileName}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 shadow-md shadow-blue-600/20 transition-all"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}


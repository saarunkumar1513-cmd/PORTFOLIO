import { motion } from "framer-motion";
import { GraduationCap, Calendar, Award } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { educationList } from "../data/education";

export default function Education() {
  return (
    <section id="education" className="py-20 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Academic Background"
          title="Education"
          subtitle="Academic milestones building a solid computer science and software engineering foundation."
        />

        <div className="relative pl-6 sm:pl-8 border-l border-slate-800 space-y-6 max-w-4xl">
          {educationList.map((edu, index) => (
            <motion.article
              key={edu.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="relative glass-card glass-card-hover rounded-2xl p-6 sm:p-7"
            >
              {/* Timeline marker */}
              <span
                aria-hidden="true"
                className={`absolute -left-[33px] sm:-left-[41px] top-7 h-4 w-4 rounded-full ring-4 ring-[#050814] ${
                  edu.current
                    ? "bg-gradient-to-r from-blue-500 to-cyan-400"
                    : "bg-slate-600"
                }`}
              />

              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-purple-500/15 border border-purple-500/30 text-purple-300 shrink-0">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-white">
                      {edu.degree}
                    </h3>
                    <p className="text-slate-300 font-medium mt-1">
                      {edu.institution}
                    </p>
                    {edu.board && (
                      <p className="text-xs font-mono text-slate-400 mt-1">
                        {edu.board}
                      </p>
                    )}
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full text-xs font-mono bg-slate-900/90 text-cyan-300 border border-slate-800 shrink-0">
                  <Calendar className="w-3.5 h-3.5" />
                  {edu.period}
                </span>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-800/80 flex items-center gap-2 text-sm">
                <Award className="w-4 h-4 text-emerald-400" />
                <span className="text-slate-400">{edu.scoreLabel}:</span>
                <span className="font-semibold text-emerald-300">
                  {edu.scoreValue}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}


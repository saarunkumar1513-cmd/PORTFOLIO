import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { experiences } from "../data/experience";

export default function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Industry Exposure"
          title="Experience & Training"
          subtitle="Hands-on industrial training and practical exposure."
        />

        <div className="relative pl-6 sm:pl-8 border-l border-slate-800 space-y-6 max-w-3xl">
          {experiences.map((exp, index) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="relative glass-card glass-card-hover rounded-2xl p-6 sm:p-7"
            >
              {/* Timeline dot */}
              <span
                aria-hidden="true"
                className="absolute -left-[33px] sm:-left-[41px] top-7 h-4 w-4 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 ring-4 ring-[#050814]"
              />

              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-blue-500/15 border border-blue-500/30 text-blue-400 shrink-0">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="inline-block text-[11px] font-mono uppercase tracking-wider text-cyan-400 mb-1">
                      {exp.type}
                    </span>
                    <h3 className="text-xl font-bold text-white">
                      {exp.role} – {exp.organization}
                    </h3>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-cyan-400" />
                  {exp.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-purple-400" />
                  {exp.date}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}


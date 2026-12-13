import { motion } from "framer-motion";
import { Code2, Server, Database, Wrench, Cpu } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { skillCategories } from "../data/skills";

const ICON_MAP = {
  Code2,
  Server,
  Database,
  Wrench,
  Cpu,
};

const ACCENT_MAP = {
  blue: {
    iconBox: "bg-blue-500/15 text-blue-400 border-blue-500/30",
    pill: "hover:border-blue-400/50 hover:text-blue-200",
  },
  cyan: {
    iconBox: "bg-cyan-500/15 text-cyan-400 border-cyan-500/30",
    pill: "hover:border-cyan-400/50 hover:text-cyan-200",
  },
  purple: {
    iconBox: "bg-purple-500/15 text-purple-400 border-purple-500/30",
    pill: "hover:border-purple-400/50 hover:text-purple-200",
  },
  emerald: {
    iconBox: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    pill: "hover:border-emerald-400/50 hover:text-emerald-200",
  },
  amber: {
    iconBox: "bg-amber-500/15 text-amber-400 border-amber-500/30",
    pill: "hover:border-amber-400/50 hover:text-amber-200",
  },
};

export default function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical Stack"
          title="Skills & Technologies"
          subtitle="Core languages, backend frameworks, relational databases, and development tools I work with."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = ICON_MAP[category.icon] || Code2;
            const accent = ACCENT_MAP[category.accent] || ACCENT_MAP.blue;

            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="glass-card glass-card-hover rounded-2xl p-6 flex flex-col"
              >
                <div className="flex items-center gap-3.5 mb-5">
                  <div
                    className={`p-2.5 rounded-xl border ${accent.iconBox}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">
                    {category.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-900/80 text-slate-200 border border-slate-800 transition-colors ${accent.pill}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}


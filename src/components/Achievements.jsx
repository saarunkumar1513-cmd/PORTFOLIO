import { motion } from "framer-motion";
import { Award, Code2, Presentation, Trophy, Calendar } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { achievements } from "../data/achievements";

const ICON_MAP = {
  Award,
  Code2,
  Presentation,
  Trophy,
};

export default function Achievements() {
  return (
    <section id="achievements" className="py-20 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Milestones"
          title="Achievements"
          subtitle="Competitive coding, academic recognition, and open-source community involvement."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievements.map((item, index) => {
            const Icon = ICON_MAP[item.icon] || Trophy;

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="glass-card glass-card-hover rounded-2xl p-6 flex items-start gap-4"
              >
                <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500/20 via-cyan-500/15 to-purple-500/20 border border-cyan-500/30 text-cyan-300 shrink-0">
                  <Icon className="w-6 h-6" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-white leading-snug">
                      {item.title}
                    </h3>
                    {item.highlight && (
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-purple-500/15 text-purple-300 border border-purple-500/30 shrink-0">
                        {item.highlight}
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                    {item.description}
                  </p>

                  {item.date && (
                    <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-mono text-slate-500">
                      <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{item.date}</span>
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}


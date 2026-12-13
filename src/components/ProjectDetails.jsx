import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Github,
  Layers,
  Sparkles,
  Workflow,
} from "lucide-react";

const STATUS_BADGE = {
  Completed: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  "In Development": "bg-amber-500/15 text-amber-300 border-amber-500/30",
  Concept: "bg-purple-500/15 text-purple-300 border-purple-500/30",
};

export default function ProjectDetails({ project }) {
  if (!project) return null;

  const statusBadge =
    STATUS_BADGE[project.status] ||
    "bg-slate-500/15 text-slate-300 border-slate-500/30";

  const screenshots =
    project.screenshots && project.screenshots.length > 0
      ? project.screenshots
      : [project.image];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20"
    >
      {/* Back navigation */}
      <Link
        to="/#projects"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-cyan-300 transition-colors mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to All Projects</span>
      </Link>

      {/* Header */}
      <div className="glass-card rounded-3xl p-6 sm:p-10 mb-8">
        <div className="flex flex-wrap items-center gap-2.5 mb-4">
          {project.featured && (
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-blue-600/85 text-white">
              <Sparkles className="w-3.5 h-3.5" />
              Featured Project
            </span>
          )}
          {project.status && (
            <span
              className={`px-3 py-1 rounded-full text-xs font-mono font-medium border ${statusBadge}`}
            >
              {project.status}
              {project.statusNote ? ` · ${project.statusNote}` : ""}
            </span>
          )}
          <span className="text-xs font-mono uppercase tracking-wider text-cyan-400 ml-1">
            {project.categoryTags
              ? project.categoryTags.join(" | ")
              : project.category}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
          {project.title}
        </h1>

        <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed max-w-4xl">
          {project.description}
        </p>

        {/* Action Links (shown only when configured) */}
        {(project.githubUrl || project.liveDemoUrl) && (
          <div className="mt-6 flex flex-wrap gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 border border-slate-700 transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>View on GitHub</span>
              </a>
            )}
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 transition-all"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Open Live Demo</span>
              </a>
            )}
          </div>
        )}

        {/* Screenshots */}
        <div className="mt-8 grid grid-cols-1 gap-4">
          {screenshots.map((src, i) => (
            <div
              key={`${src}-${i}`}
              className="rounded-2xl overflow-hidden border border-slate-800 bg-[#070B19]"
            >
              <img
                src={src}
                alt={`${project.title} preview ${i + 1}`}
                className="w-full h-auto max-h-[480px] object-cover object-center"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Technologies & Features */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
        <div className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8">
          <h2 className="text-xl font-bold text-white mb-5 flex items-center gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-cyan-400" />
            <span>Key Features</span>
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {project.features.map((feat) => (
              <li
                key={feat}
                className="flex items-start gap-2.5 text-sm text-slate-300 bg-slate-900/60 border border-slate-800/80 rounded-xl p-3"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5 glass-card rounded-2xl p-6 sm:p-8">
          <h2 className="text-xl font-bold text-white mb-5 flex items-center gap-2.5">
            <Layers className="w-5 h-5 text-blue-400" />
            <span>Technology Stack</span>
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-lg text-xs font-mono bg-slate-900/90 text-cyan-200 border border-slate-800"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* System Architecture, Hardware Components, Software Technologies, Working Methodology */}
      {project.architecture && (
        <div className="space-y-8">
          {project.architecture.overview && (
            <section className="glass-card rounded-2xl p-6 sm:p-8">
              <h2 className="text-xl font-bold text-white mb-3 flex items-center gap-2.5">
                <Layers className="w-5 h-5 text-purple-400" />
                <span>System Architecture</span>
              </h2>
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                {project.architecture.overview}
              </p>
            </section>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {project.architecture.hardwareComponents &&
              project.architecture.hardwareComponents.length > 0 && (
                <section className="glass-card rounded-2xl p-6 sm:p-8">
                  <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2.5">
                    <Cpu className="w-5 h-5 text-amber-400" />
                    <span>Hardware Components</span>
                  </h2>
                  <ul className="space-y-3">
                    {project.architecture.hardwareComponents.map((hw) => (
                      <li
                        key={hw}
                        className="flex items-start gap-2.5 text-sm text-slate-300"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-2 shrink-0" />
                        <span>{hw}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

            {project.architecture.softwareTechnologies &&
              project.architecture.softwareTechnologies.length > 0 && (
                <section
                  className={`glass-card rounded-2xl p-6 sm:p-8 ${
                    !project.architecture.hardwareComponents?.length
                      ? "lg:col-span-2"
                      : ""
                  }`}
                >
                  <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2.5">
                    <Layers className="w-5 h-5 text-cyan-400" />
                    <span>Software Technologies</span>
                  </h2>
                  <ul className="space-y-3">
                    {project.architecture.softwareTechnologies.map((sw) => (
                      <li
                        key={sw}
                        className="flex items-start gap-2.5 text-sm text-slate-300"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 shrink-0" />
                        <span>{sw}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
          </div>

          {project.architecture.workingMethodology &&
            project.architecture.workingMethodology.length > 0 && (
              <section className="glass-card rounded-2xl p-6 sm:p-8">
                <h2 className="text-xl font-bold text-white mb-5 flex items-center gap-2.5">
                  <Workflow className="w-5 h-5 text-emerald-400" />
                  <span>Working Methodology</span>
                </h2>
                <ol className="space-y-4">
                  {project.architecture.workingMethodology.map((step, idx) => (
                    <li
                      key={step}
                      className="flex items-start gap-4 text-sm sm:text-base text-slate-300"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-500/15 border border-blue-500/30 font-mono text-xs font-bold text-blue-300">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="pt-0.5 leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </section>
            )}
        </div>
      )}
    </motion.div>
  );
}


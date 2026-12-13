import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github, Sparkles } from "lucide-react";

const STATUS_STYLES = {
  Completed:
    "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  "In Development":
    "bg-amber-500/15 text-amber-300 border-amber-500/30",
  Concept:
    "bg-purple-500/15 text-purple-300 border-purple-500/30",
};

export default function ProjectCard({ project, index = 0 }) {
  const statusStyle =
    STATUS_STYLES[project.status] ||
    "bg-slate-500/15 text-slate-300 border-slate-500/30";

  const detailsPath = project.detailsUrl || `/projects/${project.slug}`;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className={`group glass-card glass-card-hover rounded-2xl overflow-hidden flex flex-col ${
        project.featured
          ? "border-blue-500/30 ring-1 ring-blue-500/15"
          : ""
      }`}
    >
      {/* Project Thumbnail */}
      <Link
        to={detailsPath}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-[#070B19] border-b border-slate-800/80"
      >
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050814]/80 via-transparent to-transparent pointer-events-none" />

        {/* Top badges: Featured & Status */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          {project.featured ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold bg-blue-600/85 text-white backdrop-blur-md shadow">
              <Sparkles className="w-3 h-3" />
              Featured
            </span>
          ) : (
            <span />
          )}

          {project.status && (
            <span
              className={`px-2.5 py-1 rounded-full text-[11px] font-mono font-medium border backdrop-blur-md ${statusStyle}`}
            >
              {project.status}
            </span>
          )}
        </div>
      </Link>

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col">
        {/* Category */}
        <div className="flex flex-wrap items-center gap-1.5 mb-2.5">
          <span className="text-xs font-mono uppercase tracking-wider text-cyan-400">
            {project.categoryTags
              ? project.categoryTags.join(" · ")
              : project.category}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors leading-snug">
          <Link to={detailsPath}>{project.title}</Link>
        </h3>

        {project.statusNote && (
          <p className="mt-1 text-xs font-mono text-amber-300/90">
            {project.statusNote}
          </p>
        )}

        {/* Short Description */}
        <p className="mt-3 text-sm text-slate-400 leading-relaxed flex-1">
          {project.description}
        </p>

        {/* Technology Badges */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-slate-900/90 text-slate-300 border border-slate-800"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 6 && (
            <span className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-slate-900/60 text-slate-400 border border-slate-800">
              +{project.technologies.length - 6} more
            </span>
          )}
        </div>

        {/* Action Buttons (GitHub & Live Demo hidden when URL is empty) */}
        <div className="mt-6 pt-4 border-t border-slate-800/80 flex flex-wrap items-center gap-2.5">
          {project.detailsUrl !== "" && (
            <Link
              to={detailsPath}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 transition-all"
            >
              <span>View Details</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700/80 transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
          )}

          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-cyan-200 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Live Demo</span>
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}


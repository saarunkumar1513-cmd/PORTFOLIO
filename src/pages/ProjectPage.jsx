import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import ProjectDetails from "../components/ProjectDetails";
import { projects } from "../data/projects";

export default function ProjectPage() {
  const { slug } = useParams();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [slug]);

  const project = projects.find(
    (item) =>
      item.slug === slug ||
      item.detailsUrl === `/projects/${slug}` ||
      String(item.id) === slug
  );

  if (!project) {
    return (
      <main className="min-h-[75vh] flex items-center justify-center px-4 pt-24">
        <div className="glass-card rounded-2xl p-8 max-w-md text-center space-y-4">
          <h1 className="text-2xl font-bold text-white">Project Not Found</h1>
          <p className="text-sm text-slate-400">
            The project you requested could not be found in{" "}
            <code className="text-cyan-300">src/data/projects.js</code>.
          </p>
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-500"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Projects</span>
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main>
      <ProjectDetails project={project} />
    </main>
  );
}


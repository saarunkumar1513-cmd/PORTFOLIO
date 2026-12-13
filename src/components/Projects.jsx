import { useMemo, useState } from "react";
import SectionHeader from "./SectionHeader";
import ProjectCard from "./ProjectCard";
import { projects, projectFilterCategories } from "../data/projects";

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") {
      return [...projects].sort((a, b) => Number(b.featured) - Number(a.featured));
    }

    return projects.filter((project) => {
      const cats = project.categories || [project.category];
      return cats.includes(selectedCategory);
    });
  }, [selectedCategory]);

  return (
    <section id="projects" className="py-20 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div className="[&>div]:mb-0">
            <SectionHeader
              eyebrow="Selected Work"
              title="Projects"
              subtitle="Practical software applications spanning Python, Django, OCR, IoT, TinyML, and relational databases."
            />
          </div>

          {/* Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {projectFilterCategories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                    active
                      ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md shadow-blue-600/25"
                      : "glass-card text-slate-300 hover:text-white hover:border-slate-600"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        ) : (
          <div className="glass-card rounded-2xl p-10 text-center text-slate-400">
            No projects found under <span className="text-white">{selectedCategory}</span> yet.
          </div>
        )}
      </div>
    </section>
  );
}


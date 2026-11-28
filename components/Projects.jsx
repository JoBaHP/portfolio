import { useState } from "react";
import { projectCategories, projects } from "../data/profile";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const visible = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" aria-labelledby="projects-title" className="section">
      <p className="eyebrow">Projects</p>
      <h2 id="projects-title" className="py-4">
        What I&apos;ve built
      </h2>
      <p className="max-w-3xl">
        ServiceNow work is client work under NDA, so those case studies use illustrative mock-ups rather than
        screenshots. Web projects link to live demos and source code where available.
      </p>

      <div role="group" aria-label="Filter projects" className="mt-8 mb-10 flex flex-wrap justify-center gap-3">
        {projectCategories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setFilter(category)}
            aria-pressed={filter === category}
            className={`rounded-lg px-6 py-2 font-medium transition duration-300 ${
              filter === category
                ? "bg-linear-to-r from-brand to-brand-2 text-white shadow-lg shadow-brand/30"
                : "bg-white text-gray-700 shadow-md hover:shadow-lg dark:bg-card-dark dark:text-gray-200"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => (
          <li key={project.slug} className="relative">
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </section>
  );
}

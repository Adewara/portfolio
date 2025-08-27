"use client";
// eslint-disable

import { useState } from "react";
import { FaGithub } from "react-icons/fa";

const projects = [
  {
    id: 1,
    title: "Portfolio Website",
    description: "A personal portfolio built with HTML, CSS, and JavaScript.",
    image: "/images/portfolio.png",
    github: "https://github.com/adewara/portfolio",
  },
  {
    id: 2,
    title: "Blog Platform",
    description: "A blog app with bookmarking functionality and a modern UI.",
    image: "/images/blog.png",
    github: "https://github.com/adewara/football-blog",
  },
  {
    id: 3,
    title: "Dashboard UI",
    description: "A responsive dashboard layout with charts and widgets.",
    image: "/images/dashboard.png",
    github: "https://github.com/adewara/dashboard-ui",
  },
];

export default function ProjectsSection() {
  const [activeId, setActiveId] = useState(projects[0].id);
  const activeProject = projects.find((p) => p.id === activeId)!;

  return (
    <section id="projects" className="py-16 h-screen">
      <h2 className="text-6xl font-bold mb-12 text-center">Projects</h2>

      <div className="flex max-w-5xl mx-auto border-5 items-center">
        {/* LEFT: timeline (border-left) + titles */}
        <div className="w-1/3 pr-8">
          <ul className="space-y-1">
            {projects.map((proj) => {
              const isActive = proj.id === activeId;
              return (
                <li key={proj.id}>
                  <button
                    onClick={() => setActiveId(proj.id)}
                    className={`w-full border-l-2 pl-4 py-3 text-left transition-colors
                      ${
                        isActive
                          ? "border-foreground text-foreground"
                          : "border-accent-3/40 text-accent-3 hover:text-foreground/90 hover:border-accent-3"
                      }`}
                  >
                    {proj.title}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* RIGHT: active project details */}
        <div className="flex-1">
          <div className="flex gap-6 items-start">
            {/* Image (16:9 @ ~300px wide) */}
            <div className="w-[300px]">
              <div className="aspect-video rounded-md overflow-hidden border border-accent-3/40">
                {/* <img
                  src={activeProject.image}
                  alt={activeProject.title}
                  className="w-full h-full object-cover"
                /> */}
              </div>
            </div>

            {/* Title & description */}
            <div className="flex-1">
              <h3 className="text-2xl font-semibold mb-2">
                {activeProject.title}
              </h3>
              <p className="text-accent-3">{activeProject.description}</p>
            </div>
          </div>

          {/* GitHub icon only */}
          <a
            href={activeProject.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex mt-6 text-foreground hover:text-accent-3 transition-colors"
            aria-label="View project on GitHub"
          >
            <FaGithub className="text-2xl" />
          </a>
        </div>
      </div>
    </section>
  );
}

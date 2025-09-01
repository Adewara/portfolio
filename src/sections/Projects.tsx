"use client";
import { useState } from "react";
import { projects } from "@/data/projects";
import { ProjectsDesktop, ProjectsMobile } from "@/components/projects";

export default function ProjectsSection() {
  const [activeId, setActiveId] = useState<number | null>(projects[0].id);

  const toggleProject = (id: number) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="projects" className="py-20 h-full">
      <div className="flex flex-col justify-center items-start gap-5">
        <h2 className="text-2xl font-semibold mb-6 text-center uppercase text-accent-3">
          Some things i&apos;ve built
        </h2>

        <ProjectsDesktop activeId={activeId} setActiveId={setActiveId} />
        <ProjectsMobile activeId={activeId} toggleProject={toggleProject} />
      </div>
    </section>
  );
}

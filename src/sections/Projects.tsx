"use client";
// eslint-disable

import { useState } from "react";
import { motion, AnimatePresence } from "@/components/FramerWrapper";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import Icon from "@/components/Icon";

const projects = [
  {
    id: 1,
    title: "Portfolio Website",
    description:
      "my personal portfolio website built with Next.js and Tailwind CSS.",
    image: "/images/portfolio.png",
    github: "https://github.com/adewara/portfolio-website",
    demo: "https://adewara.vercel.app",
  },
  {
    id: 2,
    title: "Blog Platform",
    description:
      "A football blog app with bookmarking functionality and a modern UI.",
    image: "/images/blog.png",
    github: "https://github.com/adewara/football-blog",
    demo: "https://football-blog-demo.vercel.app",
  },
  {
    id: 3,
    title: "Dashboard UI",
    description: "A responsive dashboard layout with charts and widgets.",
    image: "/images/dashboard.png",
    github: "https://github.com/adewara/dashboard-ui",
    demo: "https://dashboard-demo.vercel.app",
  },
];

export default function ProjectsSection() {
  const [activeId, setActiveId] = useState(projects[0].id);
  const activeProject = projects.find((p) => p.id === activeId)!;

  return (
    <section id="projects" className="py-20 h-screen">
      <div className="flex flex-col justify-center items-start gap-5 h-full">
        <h2 className="text-2xl font-semibold mb-6 text-center uppercase text-accent-3">
          Some things i&apos;ve built
        </h2>

        <div className="flex max-w-5xl mx-auto items-center p-6 rounded-lg">
          {/* LEFT: timeline + titles */}
          <div className="w-1/3 pr-8 relative">
            {/* Full vertical line in accent-2 */}
            <div className="absolute left-0 top-0 h-full w-[2px] bg-accent-2" />

            <ul className="space-y-1 relative">
              {projects.map((proj) => {
                const isActive = proj.id === activeId;
                return (
                  <li key={proj.id} className="relative">
                    <button
                      onClick={() => setActiveId(proj.id)}
                      className={`relative w-full pl-6 py-3 text-left transition-colors duration-300
                        ${
                          isActive
                            ? "text-foreground font-medium"
                            : "text-accent-3 hover:text-foreground/90"
                        }`}
                    >
                      {proj.title}
                      {isActive && (
                        <motion.span
                          layoutId="activeIndicator"
                          className="absolute left-0 top-0 h-full w-[2px] bg-foreground"
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 30,
                          }}
                        />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* RIGHT: active project details */}
          <div className="flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col"
              >
                <div className="flex gap-6 items-start">
                  {/* Image */}
                  <div className="w-[300px]">
                    <div className="aspect-video rounded-md overflow-hidden border border-accent-3/40">
                      <motion.img
                        src={activeProject.image}
                        alt={activeProject.title}
                        className="w-full h-full object-cover"
                        initial={{ scale: 1.05 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.5 }}
                      />
                    </div>
                  </div>

                  {/* Title & description */}
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-2">
                      {activeProject.title}
                    </h3>
                    <p className="text-accent-3">{activeProject.description}</p>

                    {/* Action icons */}
                    <div className="flex justify-end gap-4 mt-6">
                      <Icon
                        href={activeProject.github}
                        variant="default"
                        size="md"
                      >
                        <FaGithub />
                      </Icon>
                      <Icon
                        href={activeProject.demo}
                        variant="external"
                        size="md"
                      >
                        <FaExternalLinkAlt />
                      </Icon>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";
import { motion, AnimatePresence } from "@/components/FramerWrapper";
import { projects } from "@/data/projects";
import { DesktopProjectCard } from "./DesktopProjectCard";

interface ProjectsDesktopProps {
  activeId: number | null;
  setActiveId: React.Dispatch<React.SetStateAction<number | null>>;
}

export function ProjectsDesktop({
  activeId,
  setActiveId,
}: ProjectsDesktopProps) {
  return (
    <div className="hidden lg:flex max-w-5xl mx-auto items-center p-6 rounded-lg">
      <div className="w-1/3 pr-8 relative">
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

      <div className="flex-1">
        <AnimatePresence mode="wait">
          {activeId !== null && (
            <motion.div
              key={activeId}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col"
            >
              <DesktopProjectCard projectId={activeId} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

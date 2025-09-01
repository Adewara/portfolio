"use client";
import { motion, AnimatePresence } from "@/components/FramerWrapper";
import { ChevronDown } from "lucide-react";
import { projects } from "@/data/projects";
import MobileProjectCard from "./MobileProjectCard";

interface ProjectsMobileProps {
  activeId: number | null;
  toggleProject: (id: number) => void;
}

export function ProjectsMobile({
  activeId,
  toggleProject,
}: ProjectsMobileProps) {
  return (
    <div className="lg:hidden w-full max-w-2xl mx-auto shadow-md rounded-lg overflow-hidden border border-accent-3/40">
      {projects.map((proj, idx) => {
        const isActive = proj.id === activeId;
        return (
          <div
            key={proj.id}
            className={`${idx !== 0 ? "border-t border-accent-3/30" : ""}`}
          >
            <button
              onClick={() => toggleProject(proj.id)}
              className="w-full flex justify-between items-center px-4 py-3 text-left font-medium text-lg"
            >
              {proj.title}
              <motion.div
                animate={{ rotate: isActive ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <ChevronDown size={20} />
              </motion.div>
            </button>

            <AnimatePresence>
              {isActive && (
                <motion.div
                  key={proj.id}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="px-4 pb-4"
                >
                  <MobileProjectCard projectId={proj.id} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

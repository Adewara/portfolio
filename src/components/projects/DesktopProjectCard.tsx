"use client";
import { motion } from "@/components/FramerWrapper";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import Icon from "@/components/Icon";
import { projects } from "@/data/projects";

export function DesktopProjectCard({
  projectId,
}: {
  projectId: number | null;
}) {
  const project = projects.find((p) => p.id === projectId)!;

  return (
    <div className="flex gap-6 items-start">
      <div className="w-[300px]">
        <div className="aspect-video rounded-md overflow-hidden border border-accent-3/40">
          <motion.img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
            initial={{ scale: 1.05 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      <div className="flex-1">
        <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
        <p className="text-accent-3">{project.description}</p>

        <div className="flex justify-end gap-4 mt-6">
          <Icon href={project.github} variant="default" size="md">
            <FaGithub />
          </Icon>
          <Icon href={project.demo} variant="external" size="md">
            <FaExternalLinkAlt />
          </Icon>
        </div>
      </div>
    </div>
  );
}

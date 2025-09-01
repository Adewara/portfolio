"use client";

import { motion } from "@/components/FramerWrapper";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import Icon from "@/components/Icon";
import { projects } from "@/data/projects";

export default function MobileProjectCard({
  projectId,
}: {
  projectId: number;
}) {
  const project = projects.find((p) => p.id === projectId)!;

  return (
    <div className="flex flex-col gap-4">
      <div className="w-full">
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

      <div>
        <h3 className="text-lg font-semibold mb-2">{project.title}</h3>
        <p className="text-accent-3">{project.description}</p>
      </div>

      <div className="flex justify-end gap-4">
        <Icon href={project.github} variant="default" size="md">
          <FaGithub />
        </Icon>
        <Icon href={project.demo} variant="external" size="md">
          <FaExternalLinkAlt />
        </Icon>
      </div>
    </div>
  );
}

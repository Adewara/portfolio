"use client";

import { useState, useEffect } from "react";
import Box from "./Box";
import { Folder, BookOpen, Mail, Home } from "lucide-react";

const sections = [
  {
    id: "hero",
    label: "Home",
    icon: <Home strokeWidth={1} />,
    rounded: "rounded-tl-xl",
  },
  {
    id: "projects",
    label: "My Projects",
    icon: <Folder strokeWidth={1} />,
    rounded: "rounded-tr-xl",
  },
  {
    id: "blog",
    label: "My Blog",
    icon: <BookOpen strokeWidth={1} />,
    rounded: "rounded-bl-xl",
  },
  {
    id: "contact",
    label: "Contact Me",
    icon: <Mail strokeWidth={1} />,
    rounded: "rounded-br-xl",
  },
];

export default function LeftSide() {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections: string[] = [];

        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleSections.push(entry.target.id);
          }
        });

        if (visibleSections.length > 0) {
          setActiveSection(visibleSections[0]);
        } else {
          // fallback: always highlight hero
          setActiveSection("hero");
        }
      },
      { root: null, threshold: 0.5 }
    );

    sections.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((sec) => {
        const el = document.getElementById(sec.id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <aside className="hidden lg:flex flex-col px-5 justify-center w-1/3 h-[calc(100vh-5rem-5rem)] sticky top-20">
      <div className="grid grid-cols-2 gap-6 place-items-center w-96 h-96">
        {sections.map((sec) => (
          <div key={sec.id} onClick={() => handleScrollTo(sec.id)}>
            <Box {...sec} active={activeSection === sec.id} />
          </div>
        ))}
      </div>
    </aside>
  );
}

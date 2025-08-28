"use client";

import { useState, useEffect } from "react";
import Box from "./Box";
import { Folder, BookOpen, Mail, Home } from "lucide-react";

const sections = [
  {
    id: "home", // section id for the Home section
    label: "Home", // text in the box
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
  const [activeSection, setActiveSection] = useState(sections[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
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
    <aside
      className="
    flex-col w-full px-5
    lg:flex lg:w-1/3 lg:h-[calc(100vh-5rem-5rem)] lg:sticky lg:top-20
  "
    >
      <div className="grid grid-cols-2 gap-6 place-items-center">
        {sections.map((sec) => (
          <div key={sec.id} onClick={() => handleScrollTo(sec.id)}>
            <Box {...sec} active={activeSection === sec.id} />
          </div>
        ))}
      </div>
    </aside>
  );
}

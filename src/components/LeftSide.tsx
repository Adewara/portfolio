"use client";

import { useState, useEffect } from "react";
import Box from "./Box";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { Folder, BookOpen, Mail, Home } from "lucide-react";

const sections = [
  {
    id: "home", // section id for the Home section
    label: "Home", // text on the box
    icon: <Home strokeWidth={1} />, // optional icon
    rounded: "rounded-tr-xl",
  },
  {
    id: "projects",
    label: "My Projects",
    icon: <Folder strokeWidth={1} />,
    rounded: "rounded-tl-xl",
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
    <aside className="w-1/3 h-screen flex flex-col items-center justify-between sticky top-0 p-6">
      <Navbar title="Adewara Damilare" />
      <div className="grid grid-cols-2 gap-6">
        {sections.map((sec) => (
          <div key={sec.id} onClick={() => handleScrollTo(sec.id)}>
            <Box {...sec} active={activeSection === sec.id} />
          </div>
        ))}
      </div>
      <Footer />
    </aside>
  );
}

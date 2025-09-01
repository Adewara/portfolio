"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Folder, BookOpen, Mail, Home } from "lucide-react";

type Props = {
  children: React.ReactNode;
};

export default function Navbar({ children }: Props) {
  const [open, setOpen] = useState(false);
  const [showOverlay, setShowOverlay] = useState(false);

  // Keep overlay mounted until fade-out finishes
  useEffect(() => {
    if (open) {
      setShowOverlay(true);
      document.body.style.overflow = "hidden"; // lock scroll
    } else {
      const timeout = setTimeout(() => setShowOverlay(false), 300); // match duration-300
      document.body.style.overflow = ""; // restore scroll
      return () => clearTimeout(timeout);
    }
  }, [open]);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNavClick = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setOpen(false);
    }
  };

  return (
    <>
      {/* Desktop navbar */}
      <nav className="hidden fixed top-0 left-0 w-full h-20 lg:flex items-center justify-center font-sans font-bold text-4xl z-10 bg-background">
        <span
          onClick={handleClick}
          className="hover:text-accent-3 transition-colors duration-500 cursor-pointer"
        >
          {children}
        </span>
      </nav>

      {/* Mobile navbar trigger */}
      <nav className="flex fixed top-0 left-0 w-full h-20 lg:hidden items-center justify-between px-6 font-sans font-bold text-2xl z-10 bg-background">
        <span
          onClick={handleClick}
          className="hover:text-accent-3 transition-colors duration-500 cursor-pointer"
        >
          {children}
        </span>

        <button
          className="p-2 cursor-pointer"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <Menu size={32} />
        </button>
      </nav>

      {/* Dark overlay with fade + blur */}
      {showOverlay && (
        <div
          onClick={() => setOpen(false)}
          className={`fixed inset-0 bg-background/50 backdrop-blur-sm transition-opacity duration-300 ease-in-out z-20 lg:hidden ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-background shadow-2xl transform transition-transform duration-300 ease-in-out lg:hidden flex flex-col items-start pt-24 px-6 font-bold text-xl z-40 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* X icon within sidebar */}
        <button
          onClick={() => setOpen(false)}
          className="absolute top-6 right-6 cursor-pointer pr-6"
          aria-label="Close menu"
        >
          <X size={32} />
        </button>

        <div className="flex flex-col w-full mt-8">
          <button
            onClick={() => handleNavClick("home")}
            className="flex items-center gap-3 uppercase cursor-pointer hover:text-accent-3 transition-colors duration-300 py-4 w-full text-left border-accent-2/40 border-b border-muted/30"
          >
            <Home strokeWidth={1} /> Home
          </button>

          <button
            onClick={() => handleNavClick("projects")}
            className="flex items-center gap-3 uppercase cursor-pointer hover:text-accent-3 transition-colors duration-300 py-4 w-full text-left border-accent-2/40 border-b border-muted/30"
          >
            <Folder strokeWidth={1} /> My Projects
          </button>

          <button
            onClick={() => handleNavClick("blog")}
            className="flex items-center gap-3 uppercase cursor-pointer hover:text-accent-3 transition-colors duration-300 py-4 w-full text-left border-accent-2/40 border-b border-muted/30"
          >
            <BookOpen strokeWidth={1} /> My Blog
          </button>

          <button
            onClick={() => handleNavClick("contact")}
            className="flex items-center gap-3 uppercase cursor-pointer hover:text-accent-3 transition-colors duration-300 py-4 w-full text-left"
          >
            <Mail strokeWidth={1} /> Contact Me
          </button>
        </div>
      </div>
    </>
  );
}

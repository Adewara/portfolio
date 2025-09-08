"use client";

import { Menu, X, Home, Folder, BookOpen, Mail } from "lucide-react";
import { useNavbar } from "../context/NavbarContext";

export default function Navbar({ children }: { children: React.ReactNode }) {
  const { open, setOpen, showOverlay, showMobileNav, scrolled } = useNavbar();

  const handleClick = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleNavClick = (id: string) => {
    if (typeof window !== "undefined") {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        setOpen(false);
      }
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

      {/* Mobile navbar */}
      <nav
        className={`flex fixed top-0 left-0 w-full h-20 lg:hidden items-center justify-between px-6 font-sans font-bold text-2xl z-30 bg-background transition-transform duration-300 ease-in-out
          ${showMobileNav ? "translate-y-0" : "-translate-y-full"}
          ${scrolled ? "shadow-[var(--shadow-navbar)]" : "shadow-none"}`}
      >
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

      {/* Overlay */}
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
        className={`fixed top-0 right-0 h-full w-64 bg-background shadow-2xl transform transition-transform duration-300 ease-in-out lg:hidden flex flex-col items-start pt-20 px-6 font-bold text-xl z-40 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <button
          onClick={() => setOpen(false)}
          className="absolute top-6 right-6 cursor-pointer pr-6"
          aria-label="Close menu"
        >
          <X size={32} />
        </button>

        <div className="flex flex-col w-full mt-8">
          <button
            onClick={() => handleNavClick("hero")}
            className="flex items-center gap-3 uppercase hover:text-accent-3 py-4 w-full text-left border-b border-muted/30"
          >
            <Home strokeWidth={1} /> Home
          </button>
          <button
            onClick={() => handleNavClick("projects")}
            className="flex items-center gap-3 uppercase hover:text-accent-3 py-4 w-full text-left border-b border-muted/30"
          >
            <Folder strokeWidth={1} /> My Projects
          </button>
          <button
            onClick={() => handleNavClick("blog")}
            className="flex items-center gap-3 uppercase hover:text-accent-3 py-4 w-full text-left border-b border-muted/30"
          >
            <BookOpen strokeWidth={1} /> My Blog
          </button>
          <button
            onClick={() => handleNavClick("contact")}
            className="flex items-center gap-3 uppercase hover:text-accent-3 py-4 w-full text-left"
          >
            <Mail strokeWidth={1} /> Contact Me
          </button>
        </div>
      </div>
    </>
  );
}

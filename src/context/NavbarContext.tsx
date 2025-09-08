"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

type NavbarContextType = {
  open: boolean;
  setOpen: (value: boolean) => void;
  showOverlay: boolean;
  showMobileNav: boolean;
  scrolled: boolean;
};

const NavbarContext = createContext<NavbarContextType | null>(null);

export function NavbarProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [showOverlay, setShowOverlay] = useState(false);
  const [showMobileNav, setShowMobileNav] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);

  // ✅ Detect when hero leaves viewport
  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => setPastHero(!entry.isIntersecting),
      { threshold: 0.1 }
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  // ✅ Handle scroll (only after hero section)
  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 0);

      if (!pastHero) {
        setShowMobileNav(true);
        return;
      }

      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setShowMobileNav(false);
      } else {
        setShowMobileNav(true);
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pastHero]);

  // ✅ Lock body scroll when sidebar open
  useEffect(() => {
    if (open) {
      setShowOverlay(true);
      document.body.style.overflow = "hidden";
    } else {
      const timeout = setTimeout(() => setShowOverlay(false), 300);
      document.body.style.overflow = "";
      return () => clearTimeout(timeout);
    }
  }, [open]);

  return (
    <NavbarContext.Provider
      value={{ open, setOpen, showOverlay, showMobileNav, scrolled }}
    >
      {children}
    </NavbarContext.Provider>
  );
}

export function useNavbar() {
  const ctx = useContext(NavbarContext);
  if (!ctx) throw new Error("useNavbar must be used within NavbarProvider");
  return ctx;
}

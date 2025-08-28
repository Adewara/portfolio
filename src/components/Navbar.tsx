"use client";

type Props = {
  children: React.ReactNode;
};

export default function Navbar({ children }: Props) {
  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <nav className="hidden fixed top-0 left-0 w-full h-20 lg:flex items-center justify-center font-sans font-bold text-4xl z-10 bg-background">
      <span
        onClick={handleClick}
        className="hover:text-accent-3 transition-colors duration-500"
      >
        {children}
      </span>
    </nav>
  );
}

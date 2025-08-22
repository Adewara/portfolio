import Hero from "@/sections/Hero";
import Blog from "@/sections/Blog";
import Contact from "@/sections/Contact";
import Projects from "@/sections/Projects";

export default function Home() {
  return (
    <div className="px-5 sm:px-10 lg:px-20 space-y-32">
      <Hero />
      <Projects />
      <Blog />
      <Contact />
    </div>
  );
}

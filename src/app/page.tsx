import Hero from "@/sections/Hero";
import Blog from "@/sections/Blog";
import Contact from "@/sections/Contact";
import Projects from "@/sections/Projects";

export default function Home() {
  return (
    <div className="lg:pl-12">
      <Hero />
      <Projects />
      <Blog />
      <Contact />
    </div>
  );
}

// import Button from "@/components/Button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";

export default function Home() {
  return (
    <div className="min-h-screen px-5 sm:px-10 lg:px-20">
      <Navbar>Adewara Damilare</Navbar>
      <main className="border-4 border-gray-500 flex justify-between items-center min-h">
        <Hero />
      </main>
      <Footer />
    </div>
  );
}

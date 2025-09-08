import type { Metadata } from "next";
import { Poppins, Merriweather, Playfair_Display } from "next/font/google";
import "./globals.css";

import StarfieldBackground from "@/components/StarfieldBackground";
import LeftSide from "@/components/LeftSide";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { NavbarProvider } from "@/context/NavbarContext";

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["400", "600", "700"],
  subsets: ["latin"],
});

const merriweather = Merriweather({
  variable: "--font-merriweather",
  weight: ["400", "700"],
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-display",
  weight: ["400", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Adewara Damilare",
  description: "Frontend Developer Portfolio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} ${merriweather.variable} ${playfair.variable} antialiased flex flex-col min-h-screen `}
      >
        <NavbarProvider>
          {/* Starfield Background */}
          <StarfieldBackground />

          {/* Fixed Navbar */}
          <Navbar>Adewara Damilare</Navbar>

          {/* Middle content wrapper */}
          <div className="flex w-full max-w-7xl mx-auto px-6 lg:px-12 justify-center flex-1">
            {/* LEFT SIDE (fixed width, doesn’t shrink) */}
            <LeftSide />

            {/* RIGHT SIDE */}
            <main className="lg:w-2/3 relative overflow-y-auto">
              {children}
            </main>
          </div>

          {/* Footer */}
          <Footer />
        </NavbarProvider>
      </body>
    </html>
  );
}

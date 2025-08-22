import type { Metadata } from "next";
import { Poppins, Merriweather, Playfair_Display } from "next/font/google";
import "./globals.css";

import Spotlight from "@/components/Spotlight";
import LeftSide from "@/components/LeftSide";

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
        className={`${poppins.variable} ${merriweather.variable} ${playfair.variable} antialiased`}
      >
        {/* Spotlight background */}
        <Spotlight />

        {/* Page wrapper: two-column layout */}
        <div className="flex">
          {/* LEFT SIDE: scrollable content */}
          <LeftSide />

          {/* RIGHT SIDE: fixed nav + boxes + footer */}
          <main className="w-2/3 overflow-y-scroll scroll-smooth relative ">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}

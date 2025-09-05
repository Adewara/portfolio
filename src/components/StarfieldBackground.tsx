// components/StarfieldBackground.tsx
"use client";

import React, { useEffect, useState } from "react";

interface Star {
  top: string;
  left: string;
  size: string;
  duration: string;
  opacity: number;
  drift: string;
}

export default function StarfieldBackground() {
  const [stars, setStars] = useState<Star[]>([]);

  const generateStars = (count: number): Star[] =>
    Array.from({ length: count }).map(() => {
      const size = 0.5 + Math.random() * 2; // between 0.5px and 2.5px
      return {
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        size: `${size}px`,
        duration: `${2 + Math.random() * 4}s`,
        opacity: Math.random() * 0.8 + 0.2, // keep visible but varied
        drift: `${10 + Math.random() * 20}s`,
      };
    });

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      let count = 40; // mobile
      if (width >= 1024) count = 120; // desktop
      else if (width >= 640) count = 80; // tablet
      setStars(generateStars(count));
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="fixed inset-0 -z-10 bg-[var(--color-background)] overflow-hidden">
      {stars.map((star, i) => (
        <div
          key={i}
          className="bg-white rounded-full absolute"
          style={{
            top: star.top,
            left: star.left,
            width: star.size,
            height: star.size,
            opacity: star.opacity,
            animation: `twinkle ${star.duration} infinite, drift ${star.drift} infinite ease-in-out`,
          }}
        />
      ))}
    </div>
  );
}

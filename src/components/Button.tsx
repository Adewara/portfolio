"use client";

import { motion, useAnimation } from "@/components/FramerWrapper";
import { Download } from "lucide-react";
import { useState } from "react";

type Props = {
  children: string;
};

export default function Button({ children }: Props) {
  const controls = useAnimation();
  // eslint-disable-next-line
  const [isClicked, setIsClicked] = useState(false);

  const handleClick = async () => {
    setIsClicked(true);

    // Animate a quick "drop + bounce" effect
    await controls.start({
      y: [0, 8, -4, 0],
      transition: { duration: 0.6, ease: "easeInOut" },
    });

    setIsClicked(false);

    // trigger download
    const link = document.createElement("a");
    link.href = "/resume.pdf";
    link.download = "resume.pdf";
    link.click();
  };

  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      onClick={handleClick}
      className="flex items-center gap-3 bg-accent-3 text-background py-6 px-12 cursor-pointer border-2 border-transparent hover:bg-transparent hover:text-foreground hover:border-foreground transition-colors duration-500 text-xl font-serif font-semibold rounded"
    >
      {children}
      <motion.span
        animate={{
          y: [0, -3, 0], // idle bounce
        }}
        transition={{
          duration: 1,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <motion.div animate={controls}>
          <Download className="w-6 h-6" />
        </motion.div>
      </motion.span>
    </motion.button>
  );
}

import { ReactNode } from "react";
import { motion } from "@/components/FramerWrapper";

type IconProps = {
  href?: string;
  hover?: string;
  size?: "sm" | "md" | "lg";
  children: ReactNode;
  variant?: "default" | "external"; // NEW
};

const sizeMap = {
  sm: "w-6 h-6 text-base",
  md: "w-8 h-8 text-xl",
  lg: "w-12 h-12 text-2xl",
};

export default function Icon({
  href,
  hover,
  size = "md",
  children,
  variant = "default",
}: IconProps) {
  // choose styles based on variant
  const baseClasses =
    variant === "default"
      ? `flex items-center justify-center rounded-lg bg-deep-brown text-white transition-colors duration-500 ${
          hover || ""
        } ${sizeMap[size]}`
      : `flex items-center justify-center rounded-lg text-accent-3 ${sizeMap[size]} transition-colors duration-300`;

  if (href) {
    if (variant === "external") {
      return (
        <motion.a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={baseClasses}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          {children}
        </motion.a>
      );
    }

    // normal footer/social icon
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={baseClasses}
      >
        {children}
      </a>
    );
  }

  return <div className={baseClasses}>{children}</div>;
}

"use client";

import React from "react";
import { motion } from "framer-motion";

type Direction = "up" | "down" | "left" | "right" | "none";

interface RevealOnScrollProps {
  children: React.ReactNode;
  className?: string;
  direction?: Direction;
  offset?: number; // pixels
  delay?: number; // seconds
  duration?: number; // seconds
  once?: boolean;
  amount?: number; // 0..1, portion of element in view to trigger
}

export default function RevealOnScroll({
  children,
  className = "",
  direction = "up",
  offset = 24,
  delay = 0,
  duration = 0.6,
  once = true,
  amount = 0.2,
}: RevealOnScrollProps) {
  const initial = (() => {
    switch (direction) {
      case "up":
        return { opacity: 0, y: offset };
      case "down":
        return { opacity: 0, y: -offset };
      case "left":
        return { opacity: 0, x: offset };
      case "right":
        return { opacity: 0, x: -offset };
      default:
        return { opacity: 0 };
    }
  })();

  return (
    <motion.section
      className={className}
      initial={initial}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: "easeOut" }}
    >
      {children}
    </motion.section>
  );
}

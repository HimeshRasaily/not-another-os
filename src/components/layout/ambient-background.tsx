"use client";

import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";

export function AmbientBackground() {
  const { scrollYProgress } = useScroll();

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [-200, 600]
  );

  const x = useTransform(
    scrollYProgress,
    [0, 1],
    [-100, 200]
  );

  const opacity = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [0.4, 0.7, 0.3]
  );

  return (
    <motion.div
      style={{
        y,
        x,
        opacity,
      }}
      className="pointer-events-none fixed left-1/2 top-0 z-0 h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-purple-500/20 blur-[140px]"
    />
  );
}
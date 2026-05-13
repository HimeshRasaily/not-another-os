"use client";

import { motion } from "framer-motion";

const navItems = [
  {
    label: "Dashboard",
    id: "dashboard",
  },
  {
    label: "Sales",
    id: "sales",
  },
  {
    label: "Reports",
    id: "reports",
  },
];

export function FloatingNav() {
  const scrollToSection = (id: string) => {
    document
      .getElementById(id)
      ?.scrollIntoView({
        behavior: "smooth",
      });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.8,
        ease: "easeOut",
      }}
      className="fixed left-1/2 top-6 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/10 bg-black/40 px-3 py-3 backdrop-blur-2xl"
    >
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() =>
            scrollToSection(item.id)
          }
          className="rounded-full px-5 py-2 text-sm text-zinc-400 transition hover:bg-white/10 hover:text-white"
        >
          {item.label}
        </button>
      ))}
    </motion.div>
  );
}
"use client";

import { motion } from "framer-motion";
import { useTheme } from "./theme-provider";
import { Sun, Moon } from "lucide-react";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.button
      onClick={toggleTheme}
      className="relative p-2 rounded-xl transition-all duration-300 focus-visible"
      style={{
        background: "rgba(255, 255, 255, 0.05)",
        border: "1px solid var(--border)",
        color: "var(--text-secondary)",
      }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={theme === "dark"}
    >
      <motion.div
        className="relative h-6 w-6"
        initial={false}
        animate={{
          rotate: theme === "dark" ? 0 : 180,
          scale: [1, 0.8, 1],
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          animate={{
            opacity: theme === "dark" ? 1 : 0,
            scale: theme === "dark" ? 1 : 0.5,
            rotate: theme === "dark" ? 0 : -90,
          }}
          transition={{ duration: 0.2, delay: 0.1 }}
        >
          <Moon className="h-5 w-5" aria-hidden="true" />
        </motion.div>
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          animate={{
            opacity: theme === "light" ? 1 : 0,
            scale: theme === "light" ? 1 : 0.5,
            rotate: theme === "light" ? 0 : 90,
          }}
          transition={{ duration: 0.2, delay: 0.1 }}
        >
          <Sun className="h-5 w-5" aria-hidden="true" />
        </motion.div>
      </motion.div>
    </motion.button>
  );
}
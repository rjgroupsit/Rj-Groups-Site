"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronUp } from "lucide-react";

export function ScrollToTop() {
  useEffect(() => {
    const handleScroll = () => {
      // ScrollToTop visibility is handled by the component's animation
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.button
      className="fixed bottom-8 right-8 z-50 p-3 rounded-full focus-visible"
      style={{
        background: "linear-gradient(135deg, var(--primary-orange), var(--secondary-orange))",
        boxShadow: "0 10px 30px -10px rgba(255, 106, 0, 0.5)",
        border: "none",
        color: "#fff",
      }}
      whileHover={{ scale: 1.1, y: -2 }}
      whileTap={{ scale: 0.9 }}
      animate={{ rotate: [0, 0, 360] }}
      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      aria-label="Scroll to top"
    >
      <ChevronUp className="h-6 w-6" aria-hidden="true" />
    </motion.button>
  );
}
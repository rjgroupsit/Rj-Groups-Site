"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  badge?: string;
  alignment?: "left" | "center" | "right";
  showUnderline?: boolean;
  className?: string;
  titleClassName?: string;
  subtitleClassName?: string;
  children?: ReactNode;
  headingLevel?: 2 | 3 | 4 | 5 | 6;
}

function HeadingTag({ level, children, className }: { level: 2 | 3 | 4 | 5 | 6; children: ReactNode; className?: string }) {
  const tags = { 2: "h2", 3: "h3", 4: "h4", 5: "h5", 6: "h6" } as const;
  const Tag = tags[level];
  return <Tag className={className}>{children}</Tag>;
}

export function SectionTitle({
  title,
  subtitle,
  badge,
  alignment = "center",
  showUnderline = true,
  className = "",
  titleClassName = "",
  subtitleClassName = "",
  children,
  headingLevel = 2,
}: SectionTitleProps) {
  const alignClasses = {
    left: "text-left items-start",
    center: "text-center items-center",
    right: "text-right items-end",
  };

  return (
    <motion.div
      className={`flex flex-col gap-4 ${alignClasses[alignment]} ${className}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {badge && (
        <motion.span
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium border"
          style={{
            borderColor: "rgba(212, 175, 55, 0.3)",
            background: "rgba(212, 175, 55, 0.1)",
            color: "var(--gold)",
          }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.4 }}
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-500 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-500" />
          </span>
          {badge}
        </motion.span>
      )}
      <motion.div
        className="relative flex flex-col gap-2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <HeadingTag
          level={headingLevel}
          className={`font-display font-bold tracking-tight ${titleClassName}`}
        >
          {title.split(" ").map((word, i) => (
            <motion.span
              key={i}
              className="relative inline-block"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.05, duration: 0.4 }}
            >
              {word}
              {i < title.split(" ").length - 1 && " "}
            </motion.span>
          ))}
        </HeadingTag>
        {showUnderline && (
          <motion.div
            className="w-24 h-1.5"
            style={{ background: "linear-gradient(90deg, var(--gold), var(--gold-light))", borderRadius: "2px" }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.5, duration: 0.5, ease: "easeOut" }}
          />
        )}
      </motion.div>
      {subtitle && (
        <motion.p
          className={`text-lg max-w-2xl ${subtitleClassName}`}
          style={{ color: "var(--text-secondary)" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          {subtitle}
        </motion.p>
      )}
      {children && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          {children}
        </motion.div>
      )}
    </motion.div>
  );
}
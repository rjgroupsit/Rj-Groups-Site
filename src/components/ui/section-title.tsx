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

function HeadingTag({
  level,
  children,
  className,
}: {
  level: 2 | 3 | 4 | 5 | 6;
  children: ReactNode;
  className?: string;
}) {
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
      className={`flex flex-col gap-3 ${alignClasses[alignment]} ${className}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {badge && (
        <span
          className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider border"
          style={{
            borderColor: "rgba(212, 175, 55, 0.32)",
            background: "rgba(212, 175, 55, 0.1)",
            color: "var(--gold-light)",
          }}
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d4af37] opacity-75" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#d4af37]" />
          </span>
          {badge}
        </span>
      )}

      <div className={`flex flex-col gap-2.5 ${alignClasses[alignment]}`}>
        <HeadingTag
          level={headingLevel}
          className={`text-2xl sm:text-3xl lg:text-4xl font-display font-bold tracking-tight leading-tight text-white ${titleClassName}`}
        >
          {title}
        </HeadingTag>

        {showUnderline && (
          <div
            className="w-16 h-1 rounded-full"
            style={{ background: "linear-gradient(90deg, var(--gold), var(--gold-light))" }}
            aria-hidden="true"
          />
        )}
      </div>

      {subtitle && (
        <p
          className={`text-sm sm:text-base max-w-2xl leading-relaxed ${subtitleClassName}`}
          style={{ color: "var(--text-secondary)" }}
        >
          {subtitle}
        </p>
      )}

      {children && <div className="mt-1">{children}</div>}
    </motion.div>
  );
}

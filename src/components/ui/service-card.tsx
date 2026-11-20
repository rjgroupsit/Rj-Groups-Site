"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

interface ServiceCardProps {
  title: string;
  description: string;
  href: string;
  icon: ReactNode;
  image?: string;
  imageAlt?: string;
  buttonText?: string;
  className?: string;
  featured?: boolean;
}

export function ServiceCard({
  title,
  description,
  href,
  icon,
  image,
  imageAlt,
  buttonText = "View Details",
  className = "",
  featured = false,
}: ServiceCardProps) {
  return (
    <motion.article
      className={`relative overflow-hidden card-hover ${className}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {image && (
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <motion.img
            src={image}
            alt={imageAlt || ""}
            className="w-full h-full object-cover transition-transform duration-700"
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)]/90 via-[var(--background)]/30 to-transparent" />
        </div>
      )}
      <div className="relative p-6 h-full flex flex-col" style={{ background: "var(--card-bg)" }}>
        {featured && (
          <motion.span
            className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium mb-4"
            style={{
              background: "rgba(255, 106, 0, 0.2)",
              color: "var(--primary-orange)",
              border: "1px solid rgba(255, 106, 0, 0.3)",
            }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <span className="relative h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-500 opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-orange-500" />
            </span>
            Popular
          </motion.span>
        )}
        <div className="service-icon-wrapper mb-4">
          {icon}
        </div>
        <motion.h3
          className="text-xl font-bold mb-3"
          style={{ color: "var(--text-primary)" }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          {title}
        </motion.h3>
        <motion.p
          className="flex-1 mb-6"
          style={{ color: "var(--text-secondary)", lineHeight: 1.7 }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {description}
        </motion.p>
        <motion.a
          href={href}
          className="inline-flex items-center gap-2 font-medium text-sm group"
          style={{ color: "var(--primary-orange)" }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          whileHover={{ x: 4 }}
        >
          {buttonText}
          <motion.div
            className="w-6 h-6 rounded-full flex items-center justify-center"
            style={{ background: "rgba(255, 106, 0, 0.2)", border: "1px solid rgba(255, 106, 0, 0.3)" }}
            whileHover={{ rotate: 180 }}
            transition={{ duration: 0.3 }}
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </motion.div>
        </motion.a>
      </div>
    </motion.article>
  );
}
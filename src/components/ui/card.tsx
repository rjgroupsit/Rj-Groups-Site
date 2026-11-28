"use client";

import { ReactNode, HTMLAttributes, forwardRef } from "react";
import { motion, HTMLMotionProps } from "framer-motion";

interface CardProps {
  variant?: "default" | "light-gold" | "gold-gradient" | "inner-white" | "glass" | "strong";
  hover?: boolean;
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ variant = "default", hover = false, children, className = "", style, ...props }, ref) => {
    const baseClasses = "rounded-2xl transition-all duration-300";
    const variantClasses = {
      default: "bg-[var(--card-bg)] border border-[var(--border)]",
      "light-gold": "card-light-gold",
      "gold-gradient": "card-gold-gradient",
      "inner-white": "card-inner-white",
      glass: "glass",
      strong: "glass-strong",
    };
    const hoverClasses = hover ? "card-hover" : "";

    return (
      <motion.div
        ref={ref}
        className={`${baseClasses} ${variantClasses[variant]} ${hoverClasses} ${className}`}
        style={style}
        whileHover={hover ? { y: -8 } : undefined}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);

Card.displayName = "Card";

interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ children, className = "", ...props }, ref) => (
    <div ref={ref} className={`px-6 pt-6 pb-4 ${className}`} {...props}>
      {children}
    </div>
  )
);

CardHeader.displayName = "CardHeader";

interface CardContentProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export const CardContent = forwardRef<HTMLDivElement, CardContentProps>(
  ({ children, className = "", ...props }, ref) => (
    <div ref={ref} className={`px-6 pb-6 ${className}`} {...props}>
      {children}
    </div>
  )
);

CardContent.displayName = "CardContent";

interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export const CardFooter = forwardRef<HTMLDivElement, CardFooterProps>(
  ({ children, className = "", ...props }, ref) => (
    <div ref={ref} className={`px-6 pb-6 pt-4 border-t ${className}`} style={{ borderColor: "var(--border)" }} {...props}>
      {children}
    </div>
  )
);

CardFooter.displayName = "CardFooter";
"use client";

import { ReactNode } from "react";

/**
 * TiltCard - Lightweight CSS-only hover effect component
 *
 * Provides a subtle lift and shadow on hover using CSS transitions.
 * No JavaScript mouse tracking, no motion values, no per-frame calculations.
 * GPU-friendly transform and opacity only.
 *
 * Respects prefers-reduced-motion by disabling hover transforms.
 *
 * @param children - The card content
 * @param className - Additional CSS classes
 */
interface TiltCardProps {
  children: ReactNode;
  className?: string;
}

export function TiltCard({ children, className = "" }: TiltCardProps) {
  return (
    <div
      className={`relative group tilt-card ${className}`}
      style={{
        transformStyle: "preserve-3d",
      }}
    >
      <div
        className="absolute inset-0 bg-gradient-to-t from-transparent to-black/20 pointer-events-none"
        aria-hidden="true"
      />
      {children}
    </div>
  );
}

export default TiltCard;

"use client";

import { forwardRef, ButtonHTMLAttributes, ReactNode, AnchorHTMLAttributes } from "react";
import { motion } from "framer-motion";
import { useTheme } from "./theme-provider";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "gold" | "orange" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  loading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  children: ReactNode;
}

const sizeClasses = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

const variantClasses = {
  gold: "btn-gold",
  orange: "btn-orange",
  outline: "btn-outline",
  ghost: "btn-ghost",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "gold",
      size = "md",
      fullWidth = false,
      loading = false,
      leftIcon,
      rightIcon,
      children,
      className = "",
      disabled,
      ...props
    },
    ref
  ) => {
    const { theme } = useTheme();

    return (
      <motion.div
        whileTap={{ scale: 0.98 }}
        style={{ display: "inline-flex" }}
      >
        <button
          ref={ref}
          className={`relative inline-flex items-center justify-center gap-2 font-medium rounded-xl transition-all duration-300 focus-visible ${variantClasses[variant]} ${sizeClasses[size]} ${fullWidth ? "w-full" : ""} ${disabled || loading ? "opacity-50 cursor-not-allowed" : ""} ${className}`}
          disabled={disabled || loading}
          aria-busy={loading}
          {...props}
        >
          {loading && (
            <svg className="h-5 w-5 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
          )}
          {!loading && leftIcon && <span aria-hidden="true">{leftIcon}</span>}
          <span>{children}</span>
          {!loading && rightIcon && <span aria-hidden="true">{rightIcon}</span>}
        </button>
      </motion.div>
    );
  }
);

Button.displayName = "Button";

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: "gold" | "orange" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  loading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  children: ReactNode;
  external?: boolean;
  disabled?: boolean;
}

export function ButtonLink({
  href,
  external = false,
  variant = "gold",
  size = "md",
  fullWidth = false,
  loading = false,
  leftIcon,
  rightIcon,
  children,
  className = "",
  disabled,
  ...props
}: ButtonLinkProps) {
  const { theme } = useTheme();

  if (loading) {
    return (
      <motion.div whileTap={{ scale: 0.98 }} style={{ display: "inline-flex" }}>
        <button
          className={`relative inline-flex items-center justify-center gap-2 font-medium rounded-xl transition-all duration-300 focus-visible ${variantClasses[variant]} ${sizeClasses[size]} ${fullWidth ? "w-full" : ""} opacity-50 cursor-not-allowed ${className}`}
          disabled
          aria-busy="true"
        >
          <svg className="h-5 w-5 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          <span>{children}</span>
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div whileTap={{ scale: 0.98 }} style={{ display: "inline-flex" }}>
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={`relative inline-flex items-center justify-center gap-2 font-medium rounded-xl transition-all duration-300 focus-visible ${variantClasses[variant]} ${sizeClasses[size]} ${fullWidth ? "w-full" : ""} ${disabled ? "opacity-50 cursor-not-allowed pointer-events-none" : ""} ${className}`}
        aria-disabled={disabled}
        {...props}
      >
        {leftIcon && <span aria-hidden="true">{leftIcon}</span>}
        <span>{children}</span>
        {rightIcon && <span aria-hidden="true">{rightIcon}</span>}
      </a>
    </motion.div>
  );
}
import type { CSSProperties } from "react";

export type LoaderSize = "sm" | "md" | "lg" | "xl";

export type LoaderColor =
  | "blue"
  | "white"
  | "gray"
  | "green";

export interface LoaderProps {
  size?: LoaderSize;
  color?: LoaderColor;
  text?: string;
  fullScreen?: boolean;
  className?: string;
  textClassName?: string;
}

export default function Loader({
  size = "md",
  color = "blue",
  text,
  fullScreen = false,
  className = "",
  textClassName = "",
}: LoaderProps) {
  // Available sizes.
  const sizeClasses: Record<LoaderSize, string> = {
    sm: "h-5 w-5 border-2",
    md: "h-8 w-8 border-[3px]",
    lg: "h-12 w-12 border-4",
    xl: "h-16 w-16 border-4",
  };

  // Available colors.
  const colorClasses: Record<LoaderColor, string> = {
    blue: "border-blue-600 border-t-transparent",
    white: "border-white border-t-transparent",
    gray: "border-gray-500 border-t-transparent",
    green: "border-green-600 border-t-transparent",
  };

  // Validate size.
  const validSizes: LoaderSize[] = [
    "sm",
    "md",
    "lg",
    "xl",
  ];

  if (!validSizes.includes(size)) {
    console.error(
      "Loader validation error: Invalid size. Use sm, md, lg, or xl."
    );
    return null;
  }

  // Validate color.
  const validColors: LoaderColor[] = [
    "blue",
    "white",
    "gray",
    "green",
  ];

  if (!validColors.includes(color)) {
    console.error(
      "Loader validation error: Invalid color."
    );
    return null;
  }

  // Validate text.
  if (
    text !== undefined &&
    (typeof text !== "string" || text.length > 100)
  ) {
    console.error(
      "Loader validation error: Text must be a string with a maximum of 100 characters."
    );
    return null;
  }

  // Validate fullScreen.
  if (typeof fullScreen !== "boolean") {
    console.error(
      "Loader validation error: fullScreen must be a boolean."
    );
    return null;
  }

  // Validate class names.
  if (
    typeof className !== "string" ||
    typeof textClassName !== "string"
  ) {
    console.error(
      "Loader validation error: className and textClassName must be strings."
    );
    return null;
  }

  const hasText = Boolean(text?.trim());

  const spinnerStyle: CSSProperties = {
    animation: "loader-spin 0.8s linear infinite",
  };

  return (
    <>
      <div
        className={`
          flex flex-col items-center justify-center gap-3
          ${fullScreen
            ? "fixed inset-0 z-[9999] min-h-screen bg-white/90 backdrop-blur-sm"
            : ""
          }
          ${className}
        `}
        role="status"
        aria-live="polite"
        aria-label={text?.trim() || "Loading"}
      >
        {/* LOADING SPINNER */}
        <div
          className={`
            rounded-full border-solid
            ${sizeClasses[size]}
            ${colorClasses[color]}
          `}
          style={spinnerStyle}
          aria-hidden="true"
        />

        {/* LOADING TEXT */}
        {hasText && (
          <p
            className={`
              text-sm font-medium text-gray-700
              ${textClassName}
            `}
          >
            {text?.trim()}
          </p>
        )}

        {/* SCREEN READER TEXT */}
        {!hasText && (
          <span className="sr-only">
            Loading, please wait...
          </span>
        )}
      </div>

      {/* SPINNER ANIMATION */}
      <style>{`
        @keyframes loader-spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </>
  );
}
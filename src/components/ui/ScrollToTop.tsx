"use client";

import {
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type ScrollToTopPosition =
  | "bottom-right"
  | "bottom-left"
  | "bottom-center";

export interface ScrollToTopProps {
  threshold?: number;
  position?: ScrollToTopPosition;
  smooth?: boolean;
  showOnMobile?: boolean;
  icon?: ReactNode;
  label?: string;
  className?: string;
}

export default function ScrollToTop({
  threshold = 300,
  position = "bottom-right",
  smooth = true,
  showOnMobile = true,
  icon,
  label = "Scroll to top",
  className = "",
}: ScrollToTopProps) {
  const [isVisible, setIsVisible] = useState(false);

  const isValidThreshold =
    Number.isFinite(threshold) &&
    threshold >= 0 &&
    threshold <= 100000;

  const validPositions: ScrollToTopPosition[] = [
    "bottom-right",
    "bottom-left",
    "bottom-center",
  ];

  const isValidPosition = validPositions.includes(position);

  const isValidSmooth = typeof smooth === "boolean";
  const isValidMobile = typeof showOnMobile === "boolean";

  const isValidLabel =
    typeof label === "string" &&
    label.trim().length > 0 &&
    label.trim().length <= 100;

  const isValidClassName = typeof className === "string";

// Detect scrolling.
useEffect(() => {
  const handleScroll = () => {
    setIsVisible(window.scrollY > threshold);
  };

  handleScroll();

  window.addEventListener("scroll", handleScroll, {
    passive: true,
  });

  return () => {
    window.removeEventListener("scroll", handleScroll);
  };
}, [threshold]);

// Stop rendering if configuration is invalid.
if (
  !isValidThreshold ||
  !isValidPosition ||
  !isValidSmooth ||
  !isValidMobile ||
  !isValidLabel ||
  !isValidClassName
) {
  console.error(
    "ScrollToTop: Invalid props. Check threshold, position, smooth, showOnMobile, label, and className."
  );
  return null;
}

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: smooth ? "smooth" : "auto",
    });
  };

  const positionClasses: Record<
    ScrollToTopPosition,
    string
  > = {
    "bottom-right": "right-6",
    "bottom-left": "left-6",
    "bottom-center": "left-1/2 -translate-x-1/2",
  };

  if (!isVisible) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={handleScrollToTop}
      aria-label={label.trim()}
      title={label.trim()}
      className={`fixed bottom-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg shadow-blue-900/20 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300 active:scale-95 ${positionClasses[position]} ${showOnMobile ? "" : "hidden sm:flex"} ${className}`}
    >
      {icon ?? (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m18 15-6-6-6 6" />
        </svg>
      )}
    </button>
  );
}

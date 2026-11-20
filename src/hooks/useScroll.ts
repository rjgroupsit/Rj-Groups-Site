"use client";

import {
  useCallback,
  useEffect,
  useState,
} from "react";

export type ScrollDirection = "up" | "down" | "none";

export type ScrollBehaviorType =
  | "smooth"
  | "instant"
  | "auto";

export interface UseScrollOptions {
  threshold?: number;
}

export interface ScrollPositionOptions {
  top?: number;
  left?: number;
  behavior?: ScrollBehaviorType;
}

export interface UseScrollReturn {
  scrollY: number;
  scrollX: number;
  scrollDirection: ScrollDirection;
  isScrolled: boolean;
  scrollToTop: (
    behavior?: ScrollBehaviorType
  ) => void;
  scrollTo: (
    options?: ScrollPositionOptions
  ) => void;
}

export default function useScroll({
  threshold = 100,
}: UseScrollOptions = {}): UseScrollReturn {
  // Validate threshold.
  const isValidThreshold =
    typeof threshold === "number" &&
    Number.isFinite(threshold) &&
    threshold >= 0 &&
    threshold <= 100000;

  if (!isValidThreshold) {
    console.error(
      "useScroll validation error: threshold must be a finite number between 0 and 100000. Using default value 100."
    );
  }

  // Use a safe threshold if invalid.
  const safeThreshold = isValidThreshold
    ? threshold
    : 100;

  // Scroll state.
  const [scrollY, setScrollY] = useState(0);
  const [scrollX, setScrollX] = useState(0);

  const [scrollDirection, setScrollDirection] =
    useState<ScrollDirection>("none");

  // Detect page scrolling.
  const isScrolled = scrollY > safeThreshold;

  // Listen for scroll events.
  useEffect(() => {
    let previousScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const currentScrollX = window.scrollX;

      setScrollY(currentScrollY);
      setScrollX(currentScrollX);

      if (currentScrollY > previousScrollY) {
        setScrollDirection("down");
      } else if (currentScrollY < previousScrollY) {
        setScrollDirection("up");
      } else {
        setScrollDirection("none");
      }

      previousScrollY = currentScrollY;
    };

    // Set initial scroll position.
    handleScroll();

    // Add passive scroll listener.
    window.addEventListener(
      "scroll",
      handleScroll,
      { passive: true }
    );

    // Cleanup listener.
    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );
    };
  }, []);

  // Validate scroll behavior.
  const isValidBehavior = (
    behavior: unknown
  ): behavior is ScrollBehaviorType => {
    return (
      behavior === "smooth" ||
      behavior === "instant" ||
      behavior === "auto"
    );
  };

  // Scroll to the top of the page.
  const scrollToTop = useCallback(
    (behavior: ScrollBehaviorType = "smooth") => {
      if (!isValidBehavior(behavior)) {
        console.error(
          "useScroll validation error: Invalid scroll behavior."
        );
        return;
      }

      if (typeof window === "undefined") {
        return;
      }

      window.scrollTo({
        top: 0,
        left: 0,
        behavior,
      });
    },
    []
  );

  // Scroll to a specific position.
  const scrollTo = useCallback(
    (options: ScrollPositionOptions = {}) => {
      if (
        typeof options !== "object" ||
        options === null ||
        Array.isArray(options)
      ) {
        console.error(
          "useScroll validation error: Scroll options must be an object."
        );
        return;
      }

      const {
        top = window.scrollY,
        left = window.scrollX,
        behavior = "smooth",
      } = options;

      // Validate top position.
      if (
        typeof top !== "number" ||
        !Number.isFinite(top) ||
        top < 0
      ) {
        console.error(
          "useScroll validation error: top must be a non-negative finite number."
        );
        return;
      }

      // Validate left position.
      if (
        typeof left !== "number" ||
        !Number.isFinite(left) ||
        left < 0
      ) {
        console.error(
          "useScroll validation error: left must be a non-negative finite number."
        );
        return;
      }

      // Validate behavior.
      if (!isValidBehavior(behavior)) {
        console.error(
          "useScroll validation error: Invalid scroll behavior."
        );
        return;
      }

      if (typeof window === "undefined") {
        return;
      }

      window.scrollTo({
        top,
        left,
        behavior,
      });
    },
    []
  );

  return {
    scrollY,
    scrollX,
    scrollDirection,
    isScrolled,
    scrollToTop,
    scrollTo,
  };
}
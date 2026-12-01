"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "navbar" | "footer" | "mobile";
  className?: string;
  showFullName?: boolean;
}

export default function Logo({
  variant = "navbar",
  className = "",
  showFullName = true,
}: LogoProps) {
  const sizeConfig = {
    navbar: {
      imgSize: 48,
      boxClass: "w-10 h-10 sm:w-12 sm:h-12",
      titleClass: "text-base sm:text-lg",
      subtitleClass: "text-[9px] xl:text-[10px]",
    },
    footer: {
      imgSize: 44,
      boxClass: "w-11 h-11",
      titleClass: "text-lg",
      subtitleClass: "text-[10px]",
    },
    mobile: {
      imgSize: 40,
      boxClass: "w-10 h-10",
      titleClass: "text-base",
      subtitleClass: "text-[9px]",
    },
  };

  const config = sizeConfig[variant];

  return (
    <div className={cn("flex items-center gap-2.5 sm:gap-3 shrink-0", className)}>
      <div className={cn("relative shrink-0 flex items-center justify-center", config.boxClass)}>
        <Image
          src="/images/Logo.png"
          alt="RJ GROUPS Official Logo"
          width={config.imgSize}
          height={config.imgSize}
          priority={variant === "navbar"}
          className="w-full h-full object-contain"
        />
      </div>
      <div className="min-w-0 flex flex-col justify-center">
        <span
          className={cn("font-bold tracking-wide text-white leading-tight whitespace-nowrap", config.titleClass)}
        >
          RJ GROUPS
        </span>
        {showFullName && (
          <span
            className={cn(
              "hidden sm:block font-medium tracking-[0.08em] text-[#d4af37] leading-tight whitespace-nowrap mt-0.5",
              config.subtitleClass
            )}
          >
            CONSULTANCY AND TRAVEL AGENCY PRIVATE LIMITED
          </span>
        )}
      </div>
    </div>
  );
}

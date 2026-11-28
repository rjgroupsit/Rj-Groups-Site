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
    navbar: { logoHeight: 70, logoWidth: 180, textSize: "lg", fullNameSize: "xs" },
    footer: { logoHeight: 48, logoWidth: 140, textSize: "xl", fullNameSize: "xs" },
    mobile: { logoHeight: 55, logoWidth: 145, textSize: "base", fullNameSize: "xs" },
  };

  const config = sizeConfig[variant];

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <Image
        src="/images/Logo.png"
        alt="RJ GROUPS Official Logo"
        width={config.logoWidth}
        height={config.logoHeight}
        priority={variant === "navbar"}
        className={cn("object-contain w-[145px] sm:w-[180px] h-[55px] sm:h-[70px]", variant === "mobile" && "w-[145px] h-[55px]")}
        style={{ maxWidth: "100%" }}
      />
      <div className="hidden sm:block">
        <h1 className={`font-bold text-${config.textSize}`} style={{ color: "var(--text-primary)", lineHeight: 1.2 }}>
          RJ GROUPS
        </h1>
        {showFullName && (
          <p className={`text-${config.fullNameSize} -mt-0.5 font-medium`} style={{ color: "var(--gold)", lineHeight: 1.2 }}>
            CONSULTANCY AND TRAVEL AGENCY PRIVATE LIMITED
          </p>
        )}
      </div>
      {/* Mobile view - only show short name to prevent overflow */}
      <div className="sm:hidden">
        <h1 className={`font-bold text-${config.textSize}`} style={{ color: "var(--text-primary)", lineHeight: 1.2 }}>
          RJ GROUPS
        </h1>
      </div>
    </div>
  );
}
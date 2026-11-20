import type { ReactNode } from "react";

export type SectionTitleAlignment = "left" | "center" | "right";

export interface SectionTitleProps {
  title: string;
  subtitle?: string;
  badge?: string;
  alignment?: SectionTitleAlignment;
  showUnderline?: boolean;
  className?: string;
  titleClassName?: string;
  subtitleClassName?: string;
  children?: ReactNode;
  headingLevel?: 2 | 3 | 4 | 5 | 6;
}

export default function SectionTitle({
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
  // Validate title.
  if (
    typeof title !== "string" ||
    title.trim().length < 2 ||
    title.trim().length > 120
  ) {
    console.error(
      "SectionTitle: Title must contain between 2 and 120 characters."
    );
    return null;
  }

  // Validate optional subtitle.
  if (
    subtitle !== undefined &&
    (typeof subtitle !== "string" ||
      subtitle.trim().length > 300)
  ) {
    console.error(
      "SectionTitle: Subtitle must be a string with a maximum of 300 characters."
    );
    return null;
  }

  // Validate optional badge.
  if (
    badge !== undefined &&
    (typeof badge !== "string" ||
      badge.trim().length === 0 ||
      badge.trim().length > 50)
  ) {
    console.error(
      "SectionTitle: Badge must contain between 1 and 50 characters."
    );
    return null;
  }

  // Validate alignment.
  const validAlignments: SectionTitleAlignment[] = [
    "left",
    "center",
    "right",
  ];

  if (!validAlignments.includes(alignment)) {
    console.error("SectionTitle: Invalid alignment value.");
    return null;
  }

  // Validate heading level.
  const validHeadingLevels = [2, 3, 4, 5, 6];

  if (!validHeadingLevels.includes(headingLevel)) {
    console.error("SectionTitle: Invalid heading level.");
    return null;
  }

  // Validate boolean prop.
  if (typeof showUnderline !== "boolean") {
    console.error(
      "SectionTitle: showUnderline must be a boolean."
    );
    return null;
  }

  // Validate CSS class props.
  const classNames = [
    className,
    titleClassName,
    subtitleClassName,
  ];

  if (
    classNames.some(
      (value) => typeof value !== "string"
    )
  ) {
    console.error(
      "SectionTitle: CSS class values must be strings."
    );
    return null;
  }

  const alignmentClasses: Record<
    SectionTitleAlignment,
    string
  > = {
    left: "text-left items-start",
    center: "text-center items-center",
    right: "text-right items-end",
  };

  const HeadingTag = `h${headingLevel}` as
    | "h2"
    | "h3"
    | "h4"
    | "h5"
    | "h6";

  return (
    <div
      className={`
        flex flex-col
        ${alignmentClasses[alignment]}
        ${className}
      `}
    >
      {/* BADGE */}
      {badge && (
        <span
          className="
            mb-3 inline-flex items-center
            rounded-full bg-blue-100
            px-4 py-1.5 text-xs
            font-semibold uppercase
            tracking-wider text-blue-700
          "
        >
          {badge.trim()}
        </span>
      )}

      {/* TITLE */}
      <HeadingTag
        className={`
          text-3xl font-extrabold
          leading-tight tracking-tight
          text-gray-900
          sm:text-4xl lg:text-5xl
          ${titleClassName}
        `}
      >
        {title.trim()}
      </HeadingTag>

      {/* UNDERLINE */}
      {showUnderline && (
        <div
          className="
            mt-5 h-1 w-20
            rounded-full bg-blue-600
          "
          aria-hidden="true"
        />
      )}

      {/* SUBTITLE */}
      {subtitle && subtitle.trim().length > 0 && (
        <p
          className={`
            mt-5 max-w-2xl
            text-base leading-7
            text-gray-600
            sm:text-lg
            ${subtitleClassName}
          `}
        >
          {subtitle.trim()}
        </p>
      )}

      {/* OPTIONAL CHILDREN */}
      {children && (
        <div className="mt-5">
          {children}
        </div>
      )}
    </div>
  );
}
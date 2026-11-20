"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

export interface ServiceCardProps {
  title: string;
  description: string;
  href: string;
  icon?: ReactNode;
  image?: string;
  imageAlt?: string;
  buttonText?: string;
  className?: string;
}

export default function ServiceCard({
  title,
  description,
  href,
  icon,
  image,
  imageAlt,
  buttonText = "Learn More",
  className = "",
}: ServiceCardProps) {
  // Validate required text fields.
  const errors: string[] = [];

  if (typeof title !== "string" || title.trim().length < 2) {
    errors.push("Service title must contain at least 2 characters.");
  }

  if (
    typeof description !== "string" ||
    description.trim().length < 10
  ) {
    errors.push("Description must contain at least 10 characters.");
  }

  if (
    typeof href !== "string" ||
    !href.trim() ||
    (!href.startsWith("/") && !href.startsWith("https://"))
  ) {
    errors.push("A valid internal or HTTPS link is required.");
  }

  if (
    typeof buttonText !== "string" ||
    buttonText.trim().length === 0
  ) {
    errors.push("Button text cannot be empty.");
  }

  if (
    image !== undefined &&
    (typeof image !== "string" || image.trim().length === 0)
  ) {
    errors.push("Image URL must be a valid non-empty string.");
  }

  if (errors.length > 0) {
    console.error("ServiceCard validation failed:", errors);
    return null;
  }

  const isExternal = href.startsWith("https://");

  return (
    <article
      className={`
        group flex h-full flex-col overflow-hidden
        rounded-2xl border border-gray-200
        bg-white shadow-sm
        transition-all duration-300
        hover:-translate-y-2
        hover:border-blue-200
        hover:shadow-xl
        ${className}
      `}
    >
      {/* IMAGE */}
      {image && (
        <div className="relative h-52 w-full overflow-hidden bg-gray-100">
          <Image
            src={image}
            alt={imageAlt?.trim() || title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>
      )}

      {/* CARD CONTENT */}
      <div className="flex flex-1 flex-col p-6">

        {/* ICON */}
        {icon && (
          <div
            className="
              mb-5 flex h-14 w-14 items-center
              justify-center rounded-xl
              bg-blue-50 text-blue-600
              transition-colors duration-300
              group-hover:bg-blue-600
              group-hover:text-white
            "
            aria-hidden="true"
          >
            <span className="text-2xl">
              {icon}
            </span>
          </div>
        )}

        {/* TITLE */}
        <h3 className="mb-3 text-xl font-bold text-gray-900">
          {title.trim()}
        </h3>

        {/* DESCRIPTION */}
        <p className="mb-6 flex-1 text-sm leading-7 text-gray-600">
          {description.trim()}
        </p>

        {/* BUTTON LINK */}
        {isExternal ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex w-fit items-center gap-2
              font-semibold text-blue-600
              transition-colors duration-300
              hover:text-blue-800
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-blue-500
              focus-visible:ring-offset-2
            "
          >
            {buttonText.trim()}
            <span aria-hidden="true">→</span>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        ) : (
          <Link
            href={href}
            className="
              inline-flex w-fit items-center gap-2
              font-semibold text-blue-600
              transition-colors duration-300
              hover:text-blue-800
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-blue-500
              focus-visible:ring-offset-2
            "
          >
            {buttonText.trim()}
            <span aria-hidden="true">→</span>
          </Link>
        )}
      </div>
    </article>
  );
}
import React from "react";
import Link from "next/link";

interface QlentaLogoProps {
  variant?: "full" | "mark";
  onDark?: boolean;
  size?: "sm" | "md" | "lg";
  linked?: boolean;
}

export function QlentaLogo({
  variant = "full",
  onDark = false,
  size = "md",
  linked = true,
}: QlentaLogoProps) {
  const heightClass =
    variant === "mark"
      ? size === "sm"
        ? "h-8 w-8"
        : size === "lg"
          ? "h-14 w-14"
          : "h-10 w-10"
      : size === "sm"
        ? "h-10 w-auto"
        : size === "lg"
          ? "h-14 w-auto"
          : "h-12 w-auto";

  const src =
    variant === "mark"
      ? "/images/qlenta-mark.png"
      : "/images/qlenta-logo-cropped.png";

  const img = (
    <span
      className={
        onDark
          ? "inline-flex items-center rounded-xl bg-white px-3 py-1.5 shadow-sm ring-1 ring-white/20"
          : "inline-flex items-center"
      }
    >
      {/* Preserves original logo proportions, colors, and appearance */}
      <img
        src={src}
        alt="Qlenta — AI Voice Agent Agency"
        className={`${heightClass} object-contain select-none`}
      />
    </span>
  );

  if (!linked) return img;

  return (
    <Link
      href="/"
      className="inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-xl"
      aria-label="Qlenta Home"
    >
      {img}
    </Link>
  );
}

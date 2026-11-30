"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import {
  useEnquiryModal,
  type OpenEnquiryOptions,
} from "@/components/EnquiryModalProvider";
import { siteConfig } from "@/lib/config";

interface CtaTriggerButtonProps extends OpenEnquiryOptions {
  label?: string;
  variant?: "gradient" | "outline";
  className?: string;
}

export function CtaTriggerButton({
  label = "Get Started",
  variant = "gradient",
  className = "",
  ...modalOptions
}: CtaTriggerButtonProps) {
  const { openEnquiry } = useEnquiryModal();

  const styles = `inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition cursor-pointer ${
    variant === "gradient"
      ? "qlenta-cta-gradient text-white shadow-lg shadow-[#2563EB]/20"
      : "border border-[#E2E8F0] bg-white text-[#0B1B6F] hover:border-[#2563EB] hover:bg-[#EFF6FF]"
  } ${className}`;

  if (label === "Get Started") {
    return (
      <a href={siteConfig.registerUrl} className={styles}>
        {label}
        <ArrowRight className="h-4 w-4" />
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={() => openEnquiry(modalOptions)}
      className={styles}
    >
      {label}
      <ArrowRight className="h-4 w-4" />
    </button>
  );
}

"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { PricingFaqItem } from "@/data/pricing-content";

export function PricingFaqAccordion({ items }: { items: PricingFaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.question}
            className="rounded-2xl border border-[#E2E8F0] bg-white transition hover:border-[#2563EB]/30"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
            >
              <span className="text-base font-bold text-[#0B1B6F]">
                {item.question}
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[#2563EB] transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="border-t border-[#E2E8F0]/60 px-6 pb-5 pt-4 text-sm leading-relaxed text-[#475569]">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

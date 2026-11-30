"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqItems } from "@/data/site-content";
import { Reveal } from "@/components/Reveal";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-[#F8FAFC] py-20 sm:py-24 border-t border-[#E2E8F0]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#7C3AED]">
              Frequently Asked Questions
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B1B6F] sm:text-4xl">
              Clear Answers Before You Get Started.
            </h2>
            <p className="mt-4 text-base text-[#475569]">
              Everything business owners commonly ask about how Qlenta builds
              and deploys AI voice agents.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 space-y-3">
          {faqItems.map((item, idx) => {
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
                  <div className="px-6 pb-5 text-sm leading-relaxed text-[#475569] border-t border-[#E2E8F0]/60 pt-4">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

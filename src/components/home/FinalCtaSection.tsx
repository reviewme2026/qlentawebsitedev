"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, MessageSquare } from "lucide-react";
import { QlentaLogo } from "@/components/QlentaLogo";
import { siteConfig } from "@/lib/config";

const FINAL_WAVE_HEIGHTS = [
  24, 42, 66, 88, 54, 96, 72, 100, 68, 84, 52, 76, 44, 62, 34, 48, 28,
];

export function FinalCtaSection() {
  return (
    <section className="relative overflow-hidden bg-[#0B1B6F] py-20 sm:py-24 text-white">
      {/* Blue-orange ambient soundwave glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-[#2563EB]/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-[#F97316]/25 blur-3xl"
      />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-7 flex justify-center">
          <QlentaLogo onDark size="md" linked={false} />
        </div>

        {/* Elegant blue-orange gradient soundwave */}
        <div
          aria-hidden="true"
          className="mx-auto mb-8 flex h-16 max-w-md items-center justify-center gap-1.5"
        >
          {FINAL_WAVE_HEIGHTS.map((h, i) => (
            <span
              key={i}
              className="animate-wave-bar w-1.5 rounded-full"
              style={{
                height: `${Math.round(h * 0.56)}px`,
                animationDelay: `${i * 80}ms`,
                background:
                  i < 6
                    ? "#3B82F6"
                    : i < 11
                      ? "#A855F7"
                      : i < 14
                        ? "#EC4899"
                        : "#F97316",
              }}
            />
          ))}
        </div>

        <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
          Ready to Give Your Business{" "}
          <span className="qlenta-gradient-text-light">a Smarter Voice?</span>
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg text-blue-100/90 leading-relaxed">
          Let&apos;s build an AI voice agent that works around your business,
          your customers and your goals.
        </p>

        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={siteConfig.registerUrl}
            className="qlenta-cta-gradient inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-2xl px-8 py-4 text-base font-semibold text-white shadow-xl shadow-black/25 cursor-pointer"
          >
            Get Started
            <ArrowRight className="h-4 w-4" />
          </a>

          <Link
            href="/contact"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-7 py-4 text-base font-semibold text-white backdrop-blur transition hover:bg-white/20"
          >
            <MessageSquare className="h-4 w-4 text-[#FBBF24]" />
            Talk to Our Team
          </Link>
        </div>
      </div>
    </section>
  );
}

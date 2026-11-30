import React from "react";
import {
  Clock,
  Globe2,
  Headphones,
  Layers,
  Mic2,
  ShieldCheck,
  TrendingUp,
  Zap,
} from "lucide-react";
import { whyQlentaBenefits } from "@/data/site-content";
import { Reveal } from "@/components/Reveal";

const BENEFIT_ICONS = [
  Clock,
  Mic2,
  Layers,
  Globe2,
  Zap,
  TrendingUp,
  Headphones,
  ShieldCheck,
];

export function WhyQlentaSection() {
  return (
    <section className="relative overflow-hidden bg-[#0B1B6F] py-20 sm:py-24 text-white">
      {/* Animated gradient accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-1/4 h-96 w-96 rounded-full bg-[#7C3AED]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 h-96 w-96 rounded-full bg-[#F97316]/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#FBBF24]">
              Why Choose Qlenta
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              More Than Automation.{" "}
              <span className="qlenta-gradient-text-light">
                A Smarter Way to Connect.
              </span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-blue-100/85">
              We combine natural conversational design with hands-on agency
              implementation so your voice agents work reliably in real business
              conditions.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyQlentaBenefits.map((benefit, index) => {
            const Icon = BENEFIT_ICONS[index % BENEFIT_ICONS.length];
            return (
              <Reveal key={benefit.title} delayMs={index * 50}>
                <div className="group h-full rounded-2xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-sm transition hover:border-[#F97316]/50 hover:bg-white/[0.1]">
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-[#FBBF24] transition group-hover:scale-105">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-white">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-blue-100/80">
                    {benefit.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

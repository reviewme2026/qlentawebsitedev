import React from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { industries } from "@/data/site-content";
import { IndustryIcon } from "@/components/IconMap";
import { Reveal } from "@/components/Reveal";

export function IndustrySolutionsSection() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB]">
              Industry Applications
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B1B6F] sm:text-4xl">
              One Technology. Endless Business Possibilities.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#475569]">
              Practical AI voice workflows adapted to how your industry speaks
              with prospects, patients, students, and customers.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry, index) => (
            <Reveal key={industry.slug} delayMs={index * 60}>
              <article className="group flex h-full flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-7 transition-all duration-300 hover:bg-white hover:border-[#2563EB]/35 hover:shadow-xl hover:shadow-[#0B1B6F]/8">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#0B1B6F] shadow-sm border border-[#E2E8F0] group-hover:border-[#2563EB]/30 group-hover:text-[#2563EB]">
                      <IndustryIcon name={industry.iconName} className="h-6 w-6" />
                    </div>
                    <span className="rounded-full bg-[#EFF6FF] px-3 py-1 text-[11px] font-semibold text-[#2563EB]">
                      Custom Workflow
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#0B1B6F]">
                    {industry.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                    {industry.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {industry.useCases.map((uc) => (
                      <li
                        key={uc}
                        className="flex items-start gap-2.5 text-sm font-medium text-slate-700"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#7C3AED]" />
                        <span>{uc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E2E8F0] flex items-center justify-between">
                  <span className="text-xs font-medium text-[#475569]">
                    Tailored call scripts
                  </span>
                  <Link
                    href={`/industries#${industry.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#0B1B6F] hover:text-[#2563EB]"
                  >
                    Explore
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

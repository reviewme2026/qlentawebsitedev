import React from "react";
import { processSteps } from "@/data/site-content";
import { Reveal } from "@/components/Reveal";

export function HowItWorksSection() {
  return (
    <section className="bg-[#F8FAFC] py-20 sm:py-24 border-y border-[#E2E8F0]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#F97316]">
              Our Agency Process
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B1B6F] sm:text-4xl">
              From Idea to Intelligent Conversations.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#475569]">
              A structured four-step implementation approach managed end-to-end
              by the Qlenta team.
            </p>
          </div>
        </Reveal>

        {/* Horizontal timeline on desktop, vertical timeline on mobile */}
        <div className="relative mt-14">
          {/* Desktop connector bar */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-1 rounded-full qlenta-gradient-bg opacity-30"
          />

          <div className="relative grid gap-8 lg:grid-cols-4 lg:gap-6">
            {processSteps.map((item, idx) => (
              <Reveal key={item.step} delayMs={idx * 80}>
                <div className="relative flex lg:flex-col gap-5 lg:gap-0">
                  {/* Mobile vertical line */}
                  {idx < processSteps.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="lg:hidden absolute left-6 top-14 bottom-[-2rem] w-0.5 bg-gradient-to-b from-[#2563EB] to-[#F97316]/40"
                    />
                  )}

                  {/* Step marker */}
                  <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0B1B6F] text-sm font-extrabold text-white shadow-lg shadow-[#0B1B6F]/20 lg:mx-auto lg:h-14 lg:w-14 lg:mb-6">
                    <span>{item.step}</span>
                  </div>

                  {/* Step card */}
                  <div className="flex-1 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm transition hover:border-[#2563EB]/30 hover:shadow-md">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                      Step {item.step}
                    </p>
                    <h3 className="mt-1 text-xl font-bold text-[#0B1B6F]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                      {item.description}
                    </p>
                    <ul className="mt-4 space-y-2 border-t border-[#E2E8F0] pt-4 text-xs text-slate-600">
                      {item.details.map((detail) => (
                        <li key={detail} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F97316]" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

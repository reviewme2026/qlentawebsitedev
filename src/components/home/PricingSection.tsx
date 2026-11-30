"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { pricingPackages } from "@/data/site-content";
import { siteConfig } from "@/lib/config";
import { useEnquiryModal } from "@/components/EnquiryModalProvider";
import { Reveal } from "@/components/Reveal";

export function PricingSection() {
  const { openEnquiry } = useEnquiryModal();

  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB]">
              Agency Service Packages
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B1B6F] sm:text-4xl">
              An AI Solution That Fits Your Business.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#475569]">
              Every business has different call volumes, languages, and
              integration needs. Choose the service tier that matches your stage
              of automation.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-7 lg:grid-cols-3 items-stretch">
          {pricingPackages.map((pkg, idx) => (
            <Reveal key={pkg.tier} delayMs={idx * 70}>
              <div
                className={`relative flex h-full flex-col justify-between rounded-3xl p-7 sm:p-8 transition ${
                  pkg.highlighted
                    ? "border-2 border-[#2563EB] bg-gradient-to-b from-[#EFF6FF]/60 to-white shadow-xl shadow-[#0B1B6F]/10"
                    : "border border-[#E2E8F0] bg-white shadow-sm hover:border-[#2563EB]/30 hover:shadow-md"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold tracking-widest uppercase text-[#0B1B6F]">
                      {pkg.tier}
                    </span>
                    {pkg.highlighted && (
                      <span className="rounded-full qlenta-gradient-bg px-3 py-1 text-[11px] font-bold text-white">
                        Most Popular Scope
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 text-lg font-bold text-[#0B1B6F] leading-snug">
                    {pkg.subtitle}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                    {pkg.description}
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-[#E2E8F0] pt-6">
                    {pkg.scope.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-4">
                  {pkg.ctaMode === "custom" ? (
                    <button
                      type="button"
                      onClick={() =>
                        openEnquiry({
                          source: `pricing-${pkg.tier.toLowerCase()}`,
                          packageTier: pkg.tier,
                          heading: "Request a Custom Quote",
                          subheading:
                            "Share your expected call volume and integrations so we can prepare an accurate proposal.",
                        })
                      }
                      className="flex w-full items-center justify-center gap-2 rounded-2xl border border-[#0B1B6F]/20 bg-[#F8FAFC] px-6 py-3.5 text-sm font-semibold text-[#0B1B6F] transition hover:bg-[#0B1B6F] hover:text-white cursor-pointer"
                    >
                      {pkg.ctaLabel}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <a
                      href={siteConfig.registerUrl}
                      className={`flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-semibold transition cursor-pointer ${
                        pkg.highlighted
                          ? "qlenta-cta-gradient text-white shadow-lg shadow-[#2563EB]/20"
                          : "border border-[#0B1B6F]/20 bg-[#F8FAFC] text-[#0B1B6F] hover:bg-[#0B1B6F] hover:text-white"
                      }`}
                    >
                      {pkg.ctaLabel}
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delayMs={180}>
          <div className="mt-10 mx-auto max-w-3xl rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] px-6 py-4 text-center text-xs sm:text-sm text-[#475569] space-y-2">
            <p>
              <strong className="text-[#0B1B6F]">Note on Pricing:</strong> Final
              pricing depends on call volume, integrations, complexity and
              implementation requirements. We provide transparent custom
              proposals after understanding your workflow.
            </p>
            <p>
              <Link
                href="/pricing"
                className="inline-flex items-center gap-1 font-semibold text-[#2563EB] hover:text-[#0B1B6F] underline underline-offset-4"
              >
                View full monthly plans &amp; Pay As You Go rate card
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

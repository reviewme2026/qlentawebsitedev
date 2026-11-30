import type { Metadata } from "next";
import { Check, ArrowRight } from "lucide-react";
import { industries } from "@/data/site-content";
import { PageHeader } from "@/components/PageHeader";
import { IndustryIcon } from "@/components/IconMap";
import { CtaTriggerButton } from "@/components/CtaTriggerButton";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export const metadata: Metadata = {
  title: "Industry Solutions",
  description:
    "Discover how Qlenta AI voice agents serve Real Estate, Healthcare, Education, E-commerce, Hospitality, and Financial Services businesses.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Industry Solutions"
        title="Voice Automation Tailored to Your Sector."
        description="Every industry has distinct customer questions, appointment flows, and follow-up timing. Explore how Qlenta structures voice workflows across key business verticals."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          {industries.map((industry) => (
            <article
              key={industry.slug}
              id={industry.slug}
              className="scroll-mt-24 rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-10 transition hover:bg-white hover:border-[#2563EB]/30 hover:shadow-lg"
            >
              <div className="grid gap-8 lg:grid-cols-12 items-start">
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#0B1B6F]">
                      <IndustryIcon name={industry.iconName} className="h-6 w-6" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-widest text-[#2563EB]">
                      {industry.name}
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B6F]">
                    {industry.headline}
                  </h2>
                  <p className="text-base leading-relaxed text-[#475569]">
                    {industry.summary}
                  </p>

                  <div className="grid gap-2.5 sm:grid-cols-2 pt-2">
                    {industry.useCases.map((uc) => (
                      <div
                        key={uc}
                        className="flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm font-medium text-[#0B1B6F]"
                      >
                        <Check className="h-4 w-4 shrink-0 text-[#7C3AED]" />
                        <span>{uc}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-3">
                    <CtaTriggerButton
                      label={`Build for ${industry.name}`}
                      source={`industries-${industry.slug}`}
                      defaultIndustry={industry.name}
                    />
                  </div>
                </div>

                <div className="lg:col-span-5 rounded-2xl border border-[#E2E8F0] bg-white p-6 space-y-4">
                  <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#0B1B6F]">
                      Example Call Workflow
                    </p>
                    <span className="rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-[10px] font-semibold text-[#2563EB]">
                      Illustrative
                    </span>
                  </div>

                  <div className="space-y-3 text-sm">
                    <div className="rounded-xl bg-[#F8FAFC] p-3.5 border border-[#E2E8F0]">
                      <p className="text-[11px] font-bold uppercase text-[#475569]">
                        1. Trigger
                      </p>
                      <p className="mt-1 font-medium text-[#0B1B6F]">
                        {industry.sampleFlow.trigger}
                      </p>
                    </div>
                    <div className="flex justify-center">
                      <ArrowRight className="h-4 w-4 rotate-90 text-[#7C3AED]" />
                    </div>
                    <div className="rounded-xl bg-[#F8FAFC] p-3.5 border border-[#E2E8F0]">
                      <p className="text-[11px] font-bold uppercase text-[#475569]">
                        2. AI Voice Agent Action
                      </p>
                      <p className="mt-1 font-medium text-slate-700">
                        {industry.sampleFlow.action}
                      </p>
                    </div>
                    <div className="flex justify-center">
                      <ArrowRight className="h-4 w-4 rotate-90 text-[#F97316]" />
                    </div>
                    <div className="rounded-xl bg-[#EFF6FF] p-3.5 border border-[#2563EB]/20">
                      <p className="text-[11px] font-bold uppercase text-[#2563EB]">
                        3. Business Outcome
                      </p>
                      <p className="mt-1 font-semibold text-[#0B1B6F]">
                        {industry.sampleFlow.outcome}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}

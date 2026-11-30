import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { processSteps } from "@/data/site-content";
import { PageHeader } from "@/components/PageHeader";
import { CtaTriggerButton } from "@/components/CtaTriggerButton";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export const metadata: Metadata = {
  title: "How It Works",
  description:
    "See how Qlenta takes your AI voice agent from initial discovery and custom script design through deployment, integration, and ongoing optimization.",
};

export default function HowItWorksPage() {
  return (
    <>
      <PageHeader
        eyebrow="How It Works"
        title="From Idea to Intelligent Conversations."
        description="Qlenta manages the full lifecycle of your AI voice agent—from understanding your call journeys to configuring integrations and refining real conversations."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {processSteps.map((step) => (
              <div
                key={step.step}
                className="rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-8"
              >
                <div className="flex flex-col sm:flex-row sm:items-start gap-6">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#0B1B6F] text-base font-extrabold text-white shadow-md">
                    {step.step}
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB]">
                      Step {step.step}
                    </p>
                    <h2 className="mt-1 text-2xl font-extrabold text-[#0B1B6F]">
                      {step.title}
                    </h2>
                    <p className="mt-2.5 text-base leading-relaxed text-[#475569]">
                      {step.description}
                    </p>
                    <ul className="mt-5 grid gap-2.5 sm:grid-cols-3">
                      {step.details.map((detail) => (
                        <li
                          key={detail}
                          className="flex items-start gap-2 rounded-xl border border-[#E2E8F0] bg-white p-3.5 text-xs sm:text-sm text-slate-700"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-3xl border border-[#2563EB]/20 bg-[#EFF6FF]/60 p-7 sm:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold text-[#0B1B6F]">
                Ready to map your first voice workflow?
              </h3>
              <p className="mt-1.5 text-sm text-[#475569] max-w-xl">
                Tell us which calls take up your team&apos;s time today and we
                will walk you through a tailored implementation plan.
              </p>
            </div>
            <CtaTriggerButton
              label="Book a Discovery Consultation"
              source="how-it-works-cta"
            />
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}

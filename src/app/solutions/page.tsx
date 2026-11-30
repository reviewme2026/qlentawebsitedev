import type { Metadata } from "next";
import { Check } from "lucide-react";
import { services } from "@/data/site-content";
import { PageHeader } from "@/components/PageHeader";
import { ServiceIcon } from "@/components/IconMap";
import { CtaTriggerButton } from "@/components/CtaTriggerButton";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export const metadata: Metadata = {
  title: "AI Voice Agent Solutions",
  description:
    "Explore Qlenta's done-for-you AI voice agent solutions: inbound calling, outbound calling, lead qualification, appointment booking, customer support, and follow-up agents.",
};

export default function SolutionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="AI Voice Agent Solutions"
        title="Custom Voice Automation for Every Stage of Your Customer Journey."
        description="From answering every incoming ring to qualifying leads, booking appointments, and automating follow-ups—each Qlenta agent is custom-built around your business rules."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          {services.map((service) => (
            <article
              key={service.slug}
              id={service.slug}
              className="scroll-mt-24 rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-10 transition hover:border-[#2563EB]/30 hover:bg-white hover:shadow-lg"
            >
              <div className="grid gap-8 lg:grid-cols-12 items-start">
                <div className="lg:col-span-7 space-y-4">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#2563EB]">
                    <ServiceIcon name={service.iconName} className="h-6 w-6" />
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1B6F]">
                    {service.title}
                  </h2>
                  <p className="text-base leading-relaxed text-[#475569]">
                    {service.fullDescription}
                  </p>
                  <p className="text-sm font-medium text-[#0B1B6F]">
                    <span className="text-[#7C3AED] font-bold">Ideal for:</span>{" "}
                    {service.idealFor}
                  </p>
                  <div className="pt-2">
                    <CtaTriggerButton
                      label={`Configure ${service.title.replace("AI ", "")}`}
                      source={`solutions-${service.slug}`}
                      defaultSolution={service.title}
                    />
                  </div>
                </div>

                <div className="lg:col-span-5 rounded-2xl border border-[#E2E8F0] bg-white p-6">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#2563EB] mb-4">
                    Key Capabilities
                  </h3>
                  <ul className="space-y-3">
                    {service.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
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

import React from "react";
import {
  Calendar,
  Database,
  MessageSquare,
  PhoneCall,
  Users,
  Webhook,
} from "lucide-react";
import { integrationCategories } from "@/data/site-content";
import { Reveal } from "@/components/Reveal";

const CATEGORY_ICONS = [
  Database,
  MessageSquare,
  Calendar,
  PhoneCall,
  Webhook,
  Users,
];

export function IntegrationsSection() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB]">
              Technology &amp; Integrations
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B1B6F] sm:text-4xl">
              Fits Into Your Existing Business Workflow.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#475569]">
              Qlenta configures supported connections so every voice interaction
              updates your systems without forcing your team to switch tools.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {integrationCategories.map((category, idx) => {
            const Icon = CATEGORY_ICONS[idx % CATEGORY_ICONS.length];
            return (
              <Reveal key={category.title} delayMs={idx * 60}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 transition hover:bg-white hover:border-[#2563EB]/30 hover:shadow-md">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="rounded-full border border-[#E2E8F0] bg-white px-3 py-1 text-[11px] font-semibold text-[#475569]">
                        {category.protocol}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-[#0B1B6F]">
                      {category.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                      {category.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delayMs={180}>
          <p className="mt-8 text-center text-xs sm:text-sm text-[#475569]">
            Specific CRM, calendar, messaging, and telephony connectors are
            scoped and verified during your implementation discovery call.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

import React from "react";
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  PhoneIncoming,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";

const workflowStages = [
  { label: "Customer calls", icon: PhoneIncoming },
  { label: "AI answers", icon: Sparkles },
  { label: "Lead gets qualified", icon: UserCheck },
  { label: "Appointment gets booked", icon: CalendarCheck },
  { label: "Business receives a summary", icon: ClipboardList },
];

export function BusinessOutcomesSection() {
  return (
    <section className="bg-[#F8FAFC] py-20 sm:py-24 border-y border-[#E2E8F0]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#7C3AED]">
              Operational Clarity
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B1B6F] sm:text-4xl">
              Turn More Conversations Into Business Opportunities.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#475569]">
              Every answered call follows a structured path—moving customers
              from initial question to qualified action without manual chaos.
            </p>
          </div>
        </Reveal>

        {/* Workflow Pipeline Strip */}
        <Reveal delayMs={80}>
          <div className="mt-12 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 rounded-3xl border border-[#E2E8F0] bg-white p-5 sm:p-6 shadow-sm">
            {workflowStages.map((stage, idx) => {
              const Icon = stage.icon;
              return (
                <React.Fragment key={stage.label}>
                  <div className="flex flex-1 items-center gap-3 rounded-2xl bg-[#F8FAFC] px-4 py-3.5 border border-[#E2E8F0]/80">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-[#0B1B6F]">
                      {stage.label}
                    </span>
                  </div>
                  {idx < workflowStages.length - 1 && (
                    <ArrowRight className="hidden lg:block h-4 w-4 shrink-0 text-[#7C3AED]" />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </Reveal>

        {/* Illustrative UI Mockup Cards */}
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {/* Card 1: Call Summary */}
          <Reveal delayMs={100}>
            <div className="h-full rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3.5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#0B1B6F]">
                  Post-Call Summary
                </span>
                <span className="rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-[10px] font-semibold text-[#2563EB]">
                  Illustrative UI
                </span>
              </div>
              <div className="mt-4 space-y-3 text-sm">
                <div>
                  <p className="text-xs text-[#475569]">Conversation Topic</p>
                  <p className="font-semibold text-[#0B1B6F]">
                    Inbound Product &amp; Pricing Enquiry
                  </p>
                </div>
                <div className="rounded-xl bg-[#F8FAFC] p-3.5 border border-[#E2E8F0] text-xs leading-relaxed text-[#475569]">
                  Caller asked about multi-branch service availability, preferred
                  callback timing, and onboarding scope. Agent provided overview
                  and collected contact details.
                </div>
                <div className="flex items-center justify-between text-xs pt-1">
                  <span className="font-medium text-[#475569]">Next Action</span>
                  <span className="font-semibold text-[#7C3AED]">
                    Follow-up Consultation Scheduled
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Card 2: Qualified Lead Card */}
          <Reveal delayMs={160}>
            <div className="h-full rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3.5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#0B1B6F]">
                  Qualified Lead Card
                </span>
                <span className="rounded-full bg-orange-50 px-2.5 py-0.5 text-[10px] font-semibold text-[#F97316]">
                  Example Lead Record
                </span>
              </div>
              <div className="mt-4 space-y-2.5 text-xs sm:text-sm">
                <div className="flex justify-between rounded-lg bg-[#F8FAFC] px-3 py-2 border border-[#E2E8F0]">
                  <span className="text-[#475569]">Caller Name</span>
                  <span className="font-semibold text-[#0B1B6F]">Rohan M.</span>
                </div>
                <div className="flex justify-between rounded-lg bg-[#F8FAFC] px-3 py-2 border border-[#E2E8F0]">
                  <span className="text-[#475569]">Requirement</span>
                  <span className="font-semibold text-[#0B1B6F]">
                    3 BHK Visit
                  </span>
                </div>
                <div className="flex justify-between rounded-lg bg-[#F8FAFC] px-3 py-2 border border-[#E2E8F0]">
                  <span className="text-[#475569]">Preferred Language</span>
                  <span className="font-semibold text-[#0B1B6F]">
                    Hindi / English
                  </span>
                </div>
                <div className="flex justify-between rounded-lg bg-[#EFF6FF] px-3 py-2 border border-[#2563EB]/20">
                  <span className="text-[#2563EB] font-medium">Intent Tag</span>
                  <span className="font-bold text-[#0B1B6F]">
                    Ready for Advisor Call
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Card 3: Appointment Confirmation */}
          <Reveal delayMs={220}>
            <div className="h-full rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3.5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#0B1B6F]">
                  Booking &amp; Handoff Log
                </span>
                <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                  Workflow Sample
                </span>
              </div>
              <div className="mt-4 space-y-3">
                <div className="flex items-start gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#2563EB] mt-0.5" />
                  <div>
                    <p className="text-sm font-bold text-[#0B1B6F]">
                      Calendar Slot Reserved
                    </p>
                    <p className="text-xs text-[#475569] mt-0.5">
                      Confirmed directly during voice call via supported calendar
                      sync.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#F97316] mt-0.5" />
                  <div>
                    <p className="text-sm font-bold text-[#0B1B6F]">
                      Team Notification Sent
                    </p>
                    <p className="text-xs text-[#475569] mt-0.5">
                      Structured summary routed to CRM or internal team inbox
                      immediately after call end.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

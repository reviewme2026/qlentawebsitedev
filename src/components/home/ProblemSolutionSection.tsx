import React from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  MessageSquareWarning,
  PhoneMissed,
  TrendingDown,
  Wallet,
  Sparkles,
} from "lucide-react";
import { businessProblems } from "@/data/site-content";
import { Reveal } from "@/components/Reveal";

const problemIcons = [
  PhoneMissed,
  Clock,
  MessageSquareWarning,
  TrendingDown,
  Wallet,
  AlertTriangle,
];

export function ProblemSolutionSection() {
  return (
    <section className="bg-[#F8FAFC] py-20 sm:py-24 border-y border-[#E2E8F0]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB]">
              The Communication Gap
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B1B6F] sm:text-4xl">
              Your Business Should Never Miss a Conversation.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#475569]">
              Every unanswered ring or delayed callback quietly costs customer
              trust and revenue potential.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {businessProblems.map((problem, index) => {
            const Icon = problemIcons[index % problemIcons.length];
            return (
              <Reveal key={problem.title} delayMs={index * 60}>
                <div className="h-full rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm transition hover:border-[#2563EB]/30 hover:shadow-md">
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-[#F97316] border border-orange-100">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#0B1B6F]">
                    {problem.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {problem.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Solution Transition + Before & After */}
        <Reveal delayMs={120}>
          <div className="mt-16 rounded-3xl border border-[#E2E8F0] bg-white p-6 sm:p-10 shadow-lg shadow-[#0B1B6F]/5">
            <div className="mx-auto max-w-3xl text-center mb-10">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#EFF6FF] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                <Sparkles className="h-3.5 w-3.5" />
                The Qlenta Shift
              </div>
              <h3 className="mt-3 text-2xl sm:text-3xl font-extrabold text-[#0B1B6F]">
                Let AI Handle the Conversations, While You Focus on Growing Your
                Business.
              </h3>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              {/* Before Qlenta */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-7">
                <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Before Qlenta
                  </span>
                  <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-[#F97316]">
                    Manual Bottlenecks
                  </span>
                </div>
                <p className="mt-4 text-base font-semibold text-slate-800">
                  Missed calls, delayed follow-ups and lost opportunities.
                </p>
                <ul className="mt-5 space-y-3 text-sm text-[#475569]">
                  {[
                    "Incoming calls go to voicemail during busy hours or evenings",
                    "Web leads wait hours for an introductory callback",
                    "Teams repeat identical answers all day without structured logs",
                    "Promising prospects slip away without consistent follow-up",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#F97316]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* With Qlenta */}
              <div className="relative overflow-hidden rounded-2xl border border-[#2563EB]/25 bg-gradient-to-br from-[#0B1B6F] via-[#13298D] to-[#080F35] p-6 sm:p-7 text-white shadow-xl">
                <div className="flex items-center justify-between border-b border-white/15 pb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-200">
                    With Qlenta
                  </span>
                  <span className="rounded-full qlenta-gradient-bg px-3 py-1 text-xs font-semibold text-white">
                    Always-On Voice AI
                  </span>
                </div>
                <p className="mt-4 text-base font-semibold text-white">
                  Instant responses, intelligent conversations and organized
                  follow-ups.
                </p>
                <ul className="mt-5 space-y-3 text-sm text-slate-200">
                  {[
                    "Every call answered promptly 24/7 in a natural, helpful voice",
                    "Leads qualified with custom questions in real time",
                    "Appointments booked directly into your scheduling workflow",
                    "Clean call summaries and urgent handoffs delivered to your team",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FBBF24]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

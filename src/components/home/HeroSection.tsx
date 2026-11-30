"use client";

import React from "react";
import { ArrowRight, Mic, PhoneCall, Play, Sparkles } from "lucide-react";
import { siteConfig } from "@/lib/config";

const HERO_WAVE_BARS = [
  { height: 28, color: "#0B1B6F", delay: "0ms" },
  { height: 48, color: "#1D4ED8", delay: "120ms" },
  { height: 68, color: "#2563EB", delay: "240ms" },
  { height: 84, color: "#4F46E5", delay: "360ms" },
  { height: 60, color: "#7C3AED", delay: "180ms" },
  { height: 92, color: "#9333EA", delay: "300ms" },
  { height: 76, color: "#EC4899", delay: "420ms" },
  { height: 88, color: "#F97316", delay: "150ms" },
  { height: 58, color: "#FB923C", delay: "270ms" },
  { height: 40, color: "#FBBF24", delay: "90ms" },
  { height: 64, color: "#F97316", delay: "210ms" },
  { height: 44, color: "#2563EB", delay: "330ms" },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#F8FAFC] to-white pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
      {/* Subtle blue-to-orange ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-[#2563EB]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 right-0 h-[28rem] w-[28rem] rounded-full bg-gradient-to-tr from-[#7C3AED]/10 via-[#EC4899]/10 to-[#F97316]/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-4 py-1.5 shadow-sm">
              <span className="h-2 w-2 rounded-full qlenta-gradient-bg" />
              <span className="text-xs font-bold tracking-widest uppercase text-[#0B1B6F]">
                Intelligent AI Voice Agents
              </span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-[#0B1B6F] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.1]">
              Every Conversation.
              <span className="block qlenta-gradient-text mt-1">
                An Opportunity.
              </span>
            </h1>

            <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#475569]">
              Never miss a customer conversation again. Qlenta builds
              intelligent AI voice agents that answer calls, engage customers,
              qualify leads and automate business communication — 24/7.
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 pt-2">
              <a
                href={siteConfig.registerUrl}
                className="qlenta-cta-gradient inline-flex items-center justify-center gap-2 rounded-2xl px-7 py-4 text-base font-semibold text-white shadow-xl shadow-[#2563EB]/20 cursor-pointer"
              >
                Get Started
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#live-demo"
                className="inline-flex items-center justify-center gap-2.5 rounded-2xl border border-[#E2E8F0] bg-white px-6 py-4 text-base font-semibold text-[#0B1B6F] shadow-sm transition hover:border-[#2563EB]/40 hover:bg-[#EFF6FF]"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#EFF6FF] text-[#2563EB]">
                  <Play className="h-3.5 w-3.5 fill-current ml-0.5" />
                </span>
                Hear AI in Action
              </a>
            </div>

            <p className="pt-1 text-sm font-medium text-[#475569] flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#F97316] shrink-0" />
              Built for businesses that want to communicate smarter.
            </p>
          </div>

          {/* Right Voice Visualization */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-xl rounded-3xl border border-[#E2E8F0] bg-white/95 p-5 sm:p-7 shadow-2xl shadow-[#0B1B6F]/10 backdrop-blur">
              {/* Top call status bar */}
              <div className="flex items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4">
                <div className="flex items-center gap-3">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#0B1B6F]">
                      AI Voice Interface
                    </p>
                    <p className="text-xs text-[#475569]">
                      Inbound Call Preview • 24/7 Active
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-[#EFF6FF] px-3 py-1 text-[11px] font-semibold text-[#2563EB]">
                  Illustrative Preview
                </span>
              </div>

              {/* Circular animated soundwave inspired by Qlenta logo */}
              <div className="relative my-6 flex flex-col items-center justify-center py-4">
                <div className="relative flex h-44 w-44 items-center justify-center">
                  {/* Outer gradient ring */}
                  <div
                    aria-hidden="true"
                    className="animate-ring-orbit absolute inset-0 rounded-full p-[2px] opacity-80"
                    style={{
                      background:
                        "conic-gradient(from 0deg, #0B1B6F, #2563EB, #7C3AED, #EC4899, #F97316, #FBBF24, #0B1B6F)",
                      WebkitMask:
                        "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                      WebkitMaskComposite: "xor",
                      maskComposite: "exclude",
                    }}
                  />
                  {/* Pulse ring */}
                  <div
                    aria-hidden="true"
                    className="animate-pulse-ring absolute inset-3 rounded-full border-2 border-[#7C3AED]/30"
                  />
                  {/* Inner core with Qlenta logo mark */}
                  <div className="relative flex h-32 w-32 items-center justify-center rounded-full bg-white shadow-lg ring-1 ring-[#E2E8F0]">
                    <img
                      src="/images/qlenta-mark.png"
                      alt="Qlenta soundwave emblem"
                      className="h-20 w-20 object-contain"
                    />
                  </div>
                </div>

                {/* Equalizer Waveform Bars */}
                <div
                  aria-hidden="true"
                  className="mt-5 flex h-14 items-center justify-center gap-1.5"
                >
                  {HERO_WAVE_BARS.map((bar, idx) => (
                    <span
                      key={idx}
                      className="animate-wave-bar w-1.5 rounded-full"
                      style={{
                        height: `${Math.round(bar.height * 0.52)}px`,
                        backgroundColor: bar.color,
                        animationDelay: bar.delay,
                      }}
                    />
                  ))}
                </div>

                <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-1 text-xs font-medium text-[#0B1B6F]">
                  <Mic className="h-3.5 w-3.5 text-[#7C3AED]" />
                  <span>Natural Voice • Hindi &amp; English Ready</span>
                </div>
              </div>

              {/* Floating Conversation Transcript */}
              <div className="space-y-3 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                <div className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0B1B6F] text-[10px] font-bold text-white">
                    AI
                  </span>
                  <div className="rounded-2xl rounded-tl-sm bg-white px-3.5 py-2.5 text-xs sm:text-sm text-slate-700 shadow-sm border border-[#E2E8F0]">
                    “Hello! Welcome to Meridian Dental Care. Would you like to
                    book a consultation or check clinic timings?”
                  </div>
                </div>

                <div className="flex items-start justify-end gap-2.5">
                  <div className="rounded-2xl rounded-tr-sm bg-[#EFF6FF] px-3.5 py-2.5 text-xs sm:text-sm text-[#0B1B6F] border border-[#2563EB]/20">
                    “Tomorrow 5 PM appointment milega kya?”
                  </div>
                  <span className="mt-0.5 inline-flex h-6 shrink-0 items-center justify-center rounded-full bg-[#F97316] px-2 text-[10px] font-bold text-white">
                    Caller
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E8F0] pt-2.5 text-[11px]">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#0B1B6F]">
                    <PhoneCall className="h-3.5 w-3.5 text-[#2563EB]" />
                    Intent: Appointment Booking
                  </span>
                  <span className="rounded-md bg-white px-2 py-0.5 font-medium text-[#475569] border border-[#E2E8F0]">
                    Slot Check → Calendar Sync
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

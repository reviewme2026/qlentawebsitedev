import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Globe2, Layers, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { CtaTriggerButton } from "@/components/CtaTriggerButton";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Qlenta—an AI voice agent agency on a mission to make intelligent business communication accessible through practical AI automation.",
};

const pillars = [
  {
    icon: Layers,
    title: "Done-For-You Agency Execution",
    description:
      "Businesses don't have time to wrestle with raw prompts, telephony routing, and fragmented tools. We design, build, test, and manage your voice agents end-to-end.",
  },
  {
    icon: Globe2,
    title: "Built for India, Ready for Global Markets",
    description:
      "Indian customer conversations naturally blend English, Hindi, and regional nuances. We engineer voice workflows grounded in real-world conversational patterns.",
  },
  {
    icon: ShieldCheck,
    title: "Practical, Honest Automation",
    description:
      "We focus on reliable workflows with clear human handoff rules—never overpromising unsupported capabilities or forcing rigid robotic scripts.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Qlenta"
        title="Making Intelligent Business Communication Accessible."
        description="Qlenta is a specialized AI Voice Agent Agency that helps growing businesses automate customer calls, qualify leads, and book appointments through practical AI automation."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB]">
                Our Mission
              </p>
              <h2 className="text-3xl font-extrabold text-[#0B1B6F] tracking-tight">
                Practical AI Automation Built Around Real Conversations.
              </h2>
              <p className="text-base leading-relaxed text-[#475569]">
                Every day, ambitious businesses lose interested buyers and
                frustrate loyal customers simply because phone lines are busy,
                teams are occupied, or enquiries arrive after office hours.
              </p>
              <p className="text-base leading-relaxed text-[#475569]">
                Qlenta exists to close that gap. Instead of offering a generic
                chatbot widget or an intimidating self-service dashboard, we
                operate as your dedicated voice automation partner—designing,
                customizing, deploying, and refining intelligent AI voice agents
                tailored to your exact operations.
              </p>

              <div className="pt-3 flex flex-wrap gap-3">
                <CtaTriggerButton
                  label="Start Your Project"
                  source="about-page-cta"
                />
                <Link
                  href="/how-it-works"
                  className="inline-flex items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3 text-sm font-semibold text-[#0B1B6F] hover:border-[#2563EB]"
                >
                  See How We Work
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-7 sm:p-8">
              <h3 className="text-lg font-bold text-[#0B1B6F]">
                How Qlenta Differs From Generic Tools
              </h3>
              <ul className="mt-5 space-y-4">
                {[
                  "Voice-first engineering built for natural telephone conversations, not pasted text chatbots.",
                  "Custom discovery, scripting, and workflow mapping tailored to your industry.",
                  "Seamless integration planning with your existing CRM, calendar, and messaging tools.",
                  "Built-in human escalation paths so complex requests always reach your team.",
                  "Ongoing conversation review and prompt optimization after launch.",
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm leading-relaxed text-slate-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-[#E2E8F0] bg-white p-7 shadow-sm"
                >
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#0B1B6F]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}

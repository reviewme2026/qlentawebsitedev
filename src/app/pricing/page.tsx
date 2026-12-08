import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Check,
  MessageSquare,
  PhoneCall,
} from "lucide-react";
import {
  payAsYouGoRateCard,
  pricingFaqs,
  pricingPackagesList,
} from "@/data/pricing-content";
import { siteConfig } from "@/lib/config";
import { PricingFaqAccordion } from "@/components/pricing/PricingFaqAccordion";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Explore Qlenta AI calling pricing: Startee, Pro, Premium, and Startee Yearly plans starting at ₹1,500 for 1 month plus our Pay As You Go per-minute rate card in INR.",
};

export default function PricingPage() {
  return (
    <>
      {/* Hero & Breadcrumb */}
      <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-gradient-to-b from-[#F8FAFC] via-white to-white pt-10 pb-16 sm:pt-14 sm:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#2563EB]/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-[#F97316]/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2 text-xs font-medium text-[#475569]"
          >
            <Link href="/" className="hover:text-[#0B1B6F] transition">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#0B1B6F]">Pricing</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left Heading */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-4 py-1.5 shadow-sm">
                <span className="h-2 w-2 rounded-full qlenta-gradient-bg" />
                <span className="text-xs font-bold uppercase tracking-widest text-[#0B1B6F]">
                  Qlenta · Pricing
                </span>
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight text-[#0B1B6F] sm:text-5xl lg:leading-[1.12]">
                Pricing that scales{" "}
                <span className="qlenta-gradient-text">with your business.</span>
              </h1>

              <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-[#475569]">
                AI voice calling with real-minute wallet billing. Explore our
                commitment plans and the Pay As You Go rate card.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#plans"
                  className="qlenta-cta-gradient inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#2563EB]/20"
                >
                  Compare plans
                  <ArrowDown className="h-4 w-4" />
                </a>
                <a
                  href="#rate-card"
                  className="inline-flex items-center gap-2 rounded-2xl border border-[#E2E8F0] bg-white px-6 py-3.5 text-sm font-semibold text-[#0B1B6F] shadow-sm transition hover:border-[#2563EB]/40 hover:bg-[#EFF6FF]"
                >
                  View rate card
                  <ArrowDown className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Right Complementary Cost Card */}
            <div className="lg:col-span-5">
              <a
                href="#rate-card"
                className="block rounded-3xl border border-[#E2E8F0] bg-white p-6 sm:p-7 shadow-xl shadow-[#0B1B6F]/8 transition hover:border-[#2563EB]/40"
              >
                <div className="flex items-center justify-between gap-2 border-b border-[#E2E8F0] pb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                    Standard AI Voice · Pay As You Go
                  </span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                    <PhoneCall className="h-4 w-4" />
                  </span>
                </div>

                <div className="mt-5 flex items-baseline gap-2">
                  <span className="text-4xl font-extrabold text-[#0B1B6F]">
                    ₹6
                  </span>
                  <span className="text-base font-semibold text-[#475569]">
                    / minute
                  </span>
                </div>

                <div className="mt-5 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#475569]">
                    Simple cost illustration
                  </p>
                  <p className="mt-1.5 text-lg font-bold text-[#0B1B6F]">
                    3 minutes × ₹6 ={" "}
                    <span className="text-[#2563EB]">₹18</span>
                  </p>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-[#475569]">
                  Before applicable GST and separately charged services. Plan
                  and voice model rates vary.
                </p>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Plans Section */}
      <section id="plans" className="scroll-mt-20 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB]">
                Wallet &amp; Commitment Plans
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B1B6F] sm:text-4xl">
                Choose a starting point.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#475569]">
                All prices in ₹ INR. Usage is deducted from your plan wallet at
                the Rate Card rates below. GST applicable at checkout.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4 items-stretch pt-3">
            {pricingPackagesList.map((plan, idx) => (
              <Reveal key={plan.id} delayMs={idx * 60}>
                <article
                  className={`relative flex h-full flex-col justify-between rounded-3xl p-6 sm:p-7 transition ${
                    plan.popular
                      ? "border-2 border-[#F97316] bg-gradient-to-b from-[#EFF6FF]/40 to-white shadow-xl shadow-[#0B1B6F]/10"
                      : "border border-[#E2E8F0] bg-white shadow-sm hover:border-[#2563EB]/35 hover:shadow-md"
                  }`}
                >
                  {plan.popular && (
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full qlenta-gradient-bg px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-md">
                      Most Popular
                    </span>
                  )}

                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#F97316]">
                      {plan.name}
                    </p>
                    <p className="mt-2 text-sm font-medium text-[#475569] leading-snug min-h-[40px]">
                      {plan.audience}
                    </p>

                    <div className="mt-5">
                      <p className="text-3xl sm:text-[2.25rem] font-extrabold tracking-tight text-[#0B1B6F]">
                        {plan.price}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#0B1B6F]">
                        {plan.periodLabel}
                      </p>
                    </div>

                    <div className="mt-3 space-y-1 border-b border-[#E2E8F0] pb-5">
                      <p className="text-xs font-medium text-[#475569]">
                        {plan.billingLine}
                      </p>
                      <p className="text-[11px] leading-relaxed text-slate-500">
                        {plan.usageLine}
                      </p>
                    </div>

                    <div className="mt-5">
                      <p className="text-xs font-bold text-[#0B1B6F] mb-3.5">
                        What&apos;s included:
                      </p>
                      <ul className="space-y-2.5">
                        {plan.features.map((feat) => (
                          <li
                            key={feat.label}
                            className="flex items-start gap-2.5 text-sm text-slate-700"
                          >
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" />
                            <span>{feat.label}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-7 pt-4">
                    <a
                      href={siteConfig.registerUrl}
                      className={`flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-semibold transition cursor-pointer ${
                        plan.popular
                          ? "qlenta-cta-gradient text-white shadow-lg shadow-[#2563EB]/20"
                          : "border border-[#E2E8F0] bg-[#F8FAFC] text-[#0B1B6F] hover:border-[#2563EB] hover:bg-[#0B1B6F] hover:text-white"
                      }`}
                    >
                      {plan.ctaLabel}
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delayMs={180}>
            <p className="mt-10 mx-auto max-w-3xl rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] px-6 py-4 text-center text-xs sm:text-sm text-[#475569]">
              All wallet plans deduct usage according to the Pay As You Go Rate
              Card below. Confirm voice model rates and GST applicability
              before checkout.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Pay As You Go — Rate Card */}
      <section
        id="rate-card"
        className="scroll-mt-20 bg-[#F8FAFC] py-16 sm:py-24 border-y border-[#E2E8F0]"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-xs font-bold uppercase tracking-widest text-[#7C3AED]">
                Usage-Based Pricing
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B1B6F] sm:text-4xl">
                Pay As You Go — Rate Card
              </h2>
              <p className="mt-3 text-base text-[#475569]">
                No monthly commitment. Use a service and pay at its listed
                usage rate (in ₹ INR, excluding applicable GST).
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <div className="mt-10 overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-sm">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E2E8F0] bg-[#0B1B6F] text-white">
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider">
                      Service
                    </th>
                    <th className="hidden sm:table-cell px-6 py-4 text-xs font-bold uppercase tracking-wider">
                      Category
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-wider">
                      Rate · INR
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0] text-sm">
                  {payAsYouGoRateCard.map((row) => (
                    <tr
                      key={row.service}
                      className="transition hover:bg-[#F8FAFC]"
                    >
                      <td className="px-6 py-4 font-semibold text-[#0B1B6F]">
                        {row.service}
                      </td>
                      <td className="hidden sm:table-cell px-6 py-4 text-[#475569]">
                        <span className="rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-medium text-[#2563EB]">
                          {row.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right font-bold text-[#0B1B6F] tabular-nums">
                        {row.rate}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm font-semibold text-[#2563EB]">
              <Link
                href="/terms"
                className="inline-flex items-center gap-1 hover:text-[#0B1B6F] underline underline-offset-4"
              >
                Terms &amp; Conditions
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/privacy-policy"
                className="inline-flex items-center gap-1 hover:text-[#0B1B6F] underline underline-offset-4"
              >
                Privacy Policy
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1 hover:text-[#0B1B6F] underline underline-offset-4"
              >
                Billing &amp; Enterprise Enquiries
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Pricing FAQs */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center mb-12">
              <p className="text-xs font-bold uppercase tracking-widest text-[#F97316]">
                Good Questions
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B1B6F] sm:text-4xl">
                Frequently Asked Questions
              </h2>
            </div>
          </Reveal>

          <PricingFaqAccordion items={pricingFaqs} />
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="relative overflow-hidden bg-[#0B1B6F] py-20 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-1/2 -translate-y-1/2 h-80 w-80 rounded-full bg-[#2563EB]/30 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-1/2 -translate-y-1/2 h-80 w-80 rounded-full bg-[#F97316]/25 blur-3xl"
        />

        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[#FBBF24]">
            Your Next Step
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Find the plan that fits your workflow.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-blue-100/90">
            Discuss the workflow, integrations and plan that fit your business.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={siteConfig.registerUrl}
              className="qlenta-cta-gradient inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-2xl px-8 py-4 text-base font-semibold text-white shadow-xl"
            >
              Get Started
              <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              href="/contact"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-7 py-4 text-base font-semibold text-white backdrop-blur transition hover:bg-white/20"
            >
              <MessageSquare className="h-4 w-4 text-[#FBBF24]" />
              Talk to Qlenta
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

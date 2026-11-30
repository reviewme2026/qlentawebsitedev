import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/data/site-content";
import { ServiceIcon } from "@/components/IconMap";
import { Reveal } from "@/components/Reveal";

export function WhatWeBuildSection() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#7C3AED]">
              Done-For-You Voice Solutions
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B1B6F] sm:text-4xl">
              AI Voice Agents Built Around Your Business.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#475569]">
              We don&apos;t hand you a DIY tool and leave you to figure it out.
              Qlenta designs, configures, and manages custom voice agents around
              your exact customer journeys.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.slug} delayMs={index * 60}>
              <article className="group flex h-full flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB]/40 hover:shadow-xl hover:shadow-[#0B1B6F]/8">
                <div>
                  <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#2563EB] transition group-hover:bg-[#0B1B6F] group-hover:text-white">
                    <ServiceIcon name={service.iconName} className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold text-[#0B1B6F]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E2E8F0]/70">
                  <Link
                    href={`/solutions#${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] transition group-hover:text-[#0B1B6F]"
                  >
                    Learn More
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

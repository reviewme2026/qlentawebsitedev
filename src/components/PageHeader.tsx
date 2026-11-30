import React from "react";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-gradient-to-b from-[#F8FAFC] to-white py-16 sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#2563EB]/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-3.5 py-1 shadow-sm">
            <span className="h-2 w-2 rounded-full qlenta-gradient-bg" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#0B1B6F]">
              {eyebrow}
            </span>
          </div>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0B1B6F] sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#475569]">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}

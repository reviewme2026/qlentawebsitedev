import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and Conditions governing the use of the Qlenta website and AI voice agent consultation enquiries.",
};

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Terms & Conditions"
        description="Effective Date: November 2026. Please review these terms governing access to and use of the Qlenta website."
      />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-base leading-relaxed text-[#475569]">
          <div>
            <h2 className="text-xl font-bold text-[#0B1B6F]">
              1. Acceptance of Terms
            </h2>
            <p className="mt-2">
              By accessing or using this website, you agree to comply with these
              Terms &amp; Conditions and all applicable laws.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#0B1B6F]">
              2. Agency Services &amp; Scope
            </h2>
            <p className="mt-2">
              Qlenta provides custom AI voice agent design, configuration,
              deployment, and management services. Information presented on this
              website, including simulated demonstrations and illustrative
              workflows, is for general informational purposes. Actual
              project scope, supported integrations, timelines, and pricing are
              governed by written client agreements.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#0B1B6F]">
              3. Intellectual Property
            </h2>
            <p className="mt-2">
              All Qlenta trademarks, logos, visual assets, and website copy
              remain the intellectual property of Qlenta and may not be
              reproduced or modified without prior written consent.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#0B1B6F]">
              4. Client Responsibilities
            </h2>
            <p className="mt-2">
              Clients engaging Qlenta for outbound or inbound AI voice calling
              workflows are responsible for ensuring their call lists,
              customer notices, and business communications comply with
              applicable telecommunications and data protection regulations in
              their jurisdiction.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#0B1B6F]">
              5. Updates to Terms
            </h2>
            <p className="mt-2">
              Qlenta may update these Terms &amp; Conditions periodically. Any
              revisions will be reflected on this page with an updated effective
              date.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

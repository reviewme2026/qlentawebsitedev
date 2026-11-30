import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Qlenta Privacy Policy describing how business enquiry information is collected, used, and protected.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        description="Effective Date: November 2026. This policy explains how Qlenta collects, uses, and safeguards information submitted through our website."
      />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-base leading-relaxed text-[#475569]">
          <div>
            <h2 className="text-xl font-bold text-[#0B1B6F]">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              When you submit an enquiry or consultation request on our website,
              we collect the contact and business details you provide, including
              your name, business name, business email address, phone number,
              industry, selected AI voice agent solution, optional estimated
              monthly call volume, and project requirements.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#0B1B6F]">
              2. How We Use Your Information
            </h2>
            <p className="mt-2">
              We use the information solely to respond to your enquiry, prepare
              tailored service proposals, schedule consultations, and provide
              requested AI voice agent implementation services. Qlenta does not
              sell your personal or business contact data to third parties.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#0B1B6F]">
              3. Data Storage and Security
            </h2>
            <p className="mt-2">
              We apply reasonable administrative and technical safeguards to
              protect submitted enquiry records against unauthorized access,
              alteration, or disclosure.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#0B1B6F]">
              4. Third-Party Communication Channels
            </h2>
            <p className="mt-2">
              If you choose to contact us via external messaging platforms such
              as WhatsApp or email, those communications are also subject to the
              respective platform&apos;s privacy practices.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#0B1B6F]">
              5. Your Rights &amp; Contact
            </h2>
            <p className="mt-2">
              You may request access to, correction of, or deletion of your
              enquiry details at any time by contacting our team via the{" "}
              <a
                href="/contact"
                className="font-semibold text-[#2563EB] underline underline-offset-4"
              >
                Contact page
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

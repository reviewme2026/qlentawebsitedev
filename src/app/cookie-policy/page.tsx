import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "Cookie Policy explaining essential technical storage and analytics preferences on the Qlenta website.",
};

export default function CookiePolicyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Cookie Policy"
        description="Effective Date: November 2026. Learn how Qlenta handles essential browser storage and cookies."
      />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-base leading-relaxed text-[#475569]">
          <div>
            <h2 className="text-xl font-bold text-[#0B1B6F]">
              1. What Are Cookies?
            </h2>
            <p className="mt-2">
              Cookies are small text files stored on your device by websites you
              visit to support core site functionality and remember technical
              preferences.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#0B1B6F]">
              2. How Qlenta Uses Cookies
            </h2>
            <p className="mt-2">
              This website uses only strictly necessary technical mechanisms
              required for reliable page rendering and secure form submission.
              If optional analytics tools are enabled in the future, this policy
              will be updated with details and consent controls.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#0B1B6F]">
              3. Managing Browser Cookies
            </h2>
            <p className="mt-2">
              You can clear or block cookies through your browser settings at
              any time. Disabling essential browser features may affect site
              performance.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

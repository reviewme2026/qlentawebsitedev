import type { Metadata } from "next";
import { CheckCircle2, Mail, MessageCircle, Phone } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { EnquiryForm } from "@/components/EnquiryForm";
import { getWhatsAppHref, siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Qlenta to discuss custom AI voice agents for your business—inbound calling, outbound follow-ups, lead qualification, and appointment scheduling.",
};

export default function ContactPage() {
  const whatsappHref = getWhatsAppHref(
    "Hi Qlenta team, I would like to enquire about AI voice agents for my business."
  );

  return (
    <>
      <PageHeader
        eyebrow="Contact Qlenta"
        title="Let's Design Your AI Voice Agent."
        description="Share your business communication goals below. Our agency team reviews every enquiry directly to recommend a practical voice automation plan."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 items-start">
            {/* Left Info */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-7">
                <h2 className="text-xl font-bold text-[#0B1B6F]">
                  What Happens After You Submit?
                </h2>
                <ul className="mt-5 space-y-4 text-sm text-[#475569]">
                  {[
                    "We review your industry, call flow goals, and preferred languages.",
                    "We schedule a focused consultation to map inbound/outbound scripts and integrations.",
                    "You receive a clear implementation scope and custom quote—no pressure or generic templates.",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {(siteConfig.businessEmail ||
                siteConfig.businessPhone ||
                whatsappHref) && (
                <div className="rounded-3xl border border-[#E2E8F0] bg-white p-7 space-y-4">
                  <h3 className="text-base font-bold text-[#0B1B6F]">
                    Direct Contact Channels
                  </h3>
                  {siteConfig.businessEmail && (
                    <a
                      href={`mailto:${siteConfig.businessEmail}`}
                      className="flex items-center gap-3 text-sm text-[#475569] hover:text-[#0B1B6F]"
                    >
                      <Mail className="h-4 w-4 text-[#2563EB]" />
                      <span>{siteConfig.businessEmail}</span>
                    </a>
                  )}
                  {siteConfig.businessPhone && (
                    <a
                      href={`tel:${siteConfig.businessPhone.replace(/\s+/g, "")}`}
                      className="flex items-center gap-3 text-sm text-[#475569] hover:text-[#0B1B6F]"
                    >
                      <Phone className="h-4 w-4 text-[#2563EB]" />
                      <span>{siteConfig.businessPhone}</span>
                    </a>
                  )}
                  {whatsappHref && (
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-[#2563EB]/25 bg-[#EFF6FF] px-4 py-2.5 text-sm font-semibold text-[#0B1B6F] hover:border-[#2563EB]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#2563EB]" />
                      Chat on WhatsApp
                    </a>
                  )}
                </div>
              )}
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7 rounded-3xl border border-[#E2E8F0] bg-white p-6 sm:p-8 shadow-lg shadow-[#0B1B6F]/5">
              <h2 className="text-2xl font-bold text-[#0B1B6F] mb-1">
                Send Us Your Requirements
              </h2>
              <p className="text-sm text-[#475569] mb-6">
                Fill in the form below and we will get back to you promptly.
              </p>
              <EnquiryForm source="contact-page" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

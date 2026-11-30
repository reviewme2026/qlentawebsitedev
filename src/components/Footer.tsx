import React from "react";
import Link from "next/link";
import { Mail, MessageCircle, Phone, ArrowUpRight } from "lucide-react";
import { navigationLinks, services } from "@/data/site-content";
import { getWhatsAppHref, siteConfig } from "@/lib/config";
import { QlentaLogo } from "./QlentaLogo";

function InstagramIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function LinkedInIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

function FacebookIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95Z" />
    </svg>
  );
}

export function Footer() {
  const whatsappHref = getWhatsAppHref(
    "Hi Qlenta team, I would like to discuss AI voice agents for my business."
  );

  const footerServices = services.slice(0, 5);

  return (
    <footer className="bg-[#080F35] text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-5">
            <QlentaLogo onDark size="md" />
            <p className="text-sm leading-relaxed text-slate-300/90 max-w-sm">
              Qlenta builds intelligent AI voice agents that help businesses
              automate conversations, engage customers and grow smarter.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              {[
                {
                  label: "Instagram",
                  href: siteConfig.socialLinks.instagram,
                  Icon: InstagramIcon,
                },
                {
                  label: "LinkedIn",
                  href: siteConfig.socialLinks.linkedin,
                  Icon: LinkedInIcon,
                },
                {
                  label: "Facebook",
                  href: siteConfig.socialLinks.facebook,
                  Icon: FacebookIcon,
                },
              ].map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Qlenta on ${label}`}
                  title={label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-200 transition hover:border-[#2563EB] hover:bg-white/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                >
                  <Icon className="h-5 w-5" />
                  <span className="sr-only">{label}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {navigationLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-300/90 transition hover:text-white"
                  >
                    {item.label === "About Us" ? "About" : item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {footerServices.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/solutions#${service.slug}`}
                    className="text-slate-300/90 transition hover:text-white"
                  >
                    {service.title
                      .replace("AI ", "")
                      .replace(" Calling Agents", " AI Agents")}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
              Contact
            </h3>
            <ul className="space-y-3 text-sm">
              {siteConfig.businessEmail ? (
                <li>
                  <a
                    href={`mailto:${siteConfig.businessEmail}`}
                    className="inline-flex items-center gap-2 text-slate-300/90 transition hover:text-white"
                  >
                    <Mail className="h-4 w-4 text-[#60A5FA]" />
                    <span>{siteConfig.businessEmail}</span>
                  </a>
                </li>
              ) : null}

              {siteConfig.businessPhone ? (
                <li>
                  <a
                    href={`tel:${siteConfig.businessPhone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-2 text-slate-300/90 transition hover:text-white"
                  >
                    <Phone className="h-4 w-4 text-[#60A5FA]" />
                    <span>{siteConfig.businessPhone}</span>
                  </a>
                </li>
              ) : null}

              {whatsappHref ? (
                <li>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-slate-300/90 transition hover:text-white"
                  >
                    <MessageCircle className="h-4 w-4 text-[#FB923C]" />
                    <span>WhatsApp Support</span>
                  </a>
                </li>
              ) : null}

              {!siteConfig.businessEmail &&
              !siteConfig.businessPhone &&
              !whatsappHref ? (
                <li className="text-slate-300/85 leading-relaxed">
                  Reach our team directly through our{" "}
                  <Link
                    href="/contact"
                    className="text-white underline underline-offset-4 hover:text-[#FB923C]"
                  >
                    Contact Enquiry Form
                  </Link>{" "}
                  for a tailored response.
                </li>
              ) : null}

              <li className="pt-1">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FBBF24] hover:underline"
                >
                  Schedule a Consultation
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between text-xs text-slate-400">
          <p>© 2026 Qlenta. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-white transition">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition">
              Terms &amp; Conditions
            </Link>
            <Link href="/cookie-policy" className="hover:text-white transition">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

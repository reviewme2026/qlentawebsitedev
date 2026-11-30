import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { EnquiryModalProvider } from "@/components/EnquiryModalProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { siteConfig } from "@/lib/config";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Qlenta | Intelligent AI Voice Agents for Businesses",
    template: "%s | Qlenta",
  },
  description:
    "Qlenta is a done-for-you AI Voice Agent Agency in India that designs, builds, customizes, deploys, and manages intelligent inbound and outbound AI calling agents.",
  keywords: [
    "AI Voice Agents",
    "AI Voice Agent Company India",
    "AI Calling Agents",
    "AI Phone Call Automation",
    "AI Inbound Calling",
    "AI Outbound Calling",
    "AI Lead Qualification",
    "AI Appointment Booking",
    "AI Customer Support Automation",
    "Multilingual AI Voice Agents",
  ],
  metadataBase: new URL(siteConfig.siteUrl),
  openGraph: {
    title: "Qlenta | Intelligent AI Voice Agents for Businesses",
    description:
      "Never miss a customer conversation again. Done-for-you AI voice agents that answer calls, qualify leads, book appointments, and automate business communication 24/7.",
    type: "website",
    siteName: "Qlenta",
  },
  icons: {
    icon: "/images/qlenta-mark.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${inter.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-white text-slate-900 antialiased selection:bg-[#2563EB]/15 selection:text-[#0B1B6F]">
        <EnquiryModalProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </EnquiryModalProvider>
      </body>
    </html>
  );
}

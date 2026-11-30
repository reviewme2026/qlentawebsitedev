export const siteConfig = {
  name: "Qlenta",
  tagline: "Intelligent AI Voice Agents",
  description:
    "Qlenta is a done-for-you AI voice agent agency that designs, builds, customizes, deploys, and manages AI voice agents for businesses in India and globally.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://qlenta.example.com",
  registerUrl: "https://voice.qlenta.com/register",
  businessEmail: process.env.NEXT_PUBLIC_BUSINESS_EMAIL?.trim() || "",
  businessPhone: process.env.NEXT_PUBLIC_BUSINESS_PHONE?.trim() || "",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || "",
  socialLinks: {
    instagram:
      process.env.NEXT_PUBLIC_INSTAGRAM_URL?.trim() ||
      "https://www.instagram.com/",
    linkedin:
      process.env.NEXT_PUBLIC_LINKEDIN_URL?.trim() ||
      "https://www.linkedin.com/",
    facebook:
      process.env.NEXT_PUBLIC_FACEBOOK_URL?.trim() ||
      "https://www.facebook.com/",
  },
};

export function getWhatsAppHref(prefillMessage?: string): string | null {
  const digits = siteConfig.whatsappNumber.replace(/[^\d]/g, "");
  if (!digits) return null;
  const text = prefillMessage
    ? `?text=${encodeURIComponent(prefillMessage)}`
    : "";
  return `https://wa.me/${digits}${text}`;
}

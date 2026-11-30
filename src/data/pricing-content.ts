export interface MonthlyPlanFeature {
  label: string;
  included: boolean;
}

export interface MonthlyPlan {
  id: "starter" | "growth" | "scale";
  name: string;
  badge: string;
  popular?: boolean;
  audience: string;
  priceMonthly: string;
  prepaidCredits: string;
  includedMinutes: string;
  virtualNumbers: string;
  overageRate: string;
  features: MonthlyPlanFeature[];
  ctaLabel: string;
  ctaType: "register" | "contact";
}

export interface RateCardRow {
  service: string;
  rate: string;
  category: string;
}

export interface PricingFaqItem {
  question: string;
  answer: string;
}

export const monthlyPlans: MonthlyPlan[] = [
  {
    id: "starter",
    name: "Starter",
    badge: "Monthly commitment",
    audience: "Solopreneurs & small businesses testing AI calling",
    priceMonthly: "₹1,800",
    prepaidCredits: "₹2,000",
    includedMinutes: "~333 min",
    virtualNumbers: "1 included",
    overageRate: "Overage: ₹6.00/min",
    features: [
      { label: "AI Voice Agent (₹6/min)", included: true },
      { label: "Basic Analytics", included: true },
      { label: "Email Support", included: true },
      { label: "1 Virtual Phone Number", included: true },
      { label: "Cloned Voice not included", included: false },
      { label: "Priority Support not included", included: false },
    ],
    ctaLabel: "Get Started",
    ctaType: "register",
  },
  {
    id: "growth",
    name: "Growth",
    badge: "Most popular",
    popular: true,
    audience: "Growing businesses & sales teams of 5–20 people",
    priceMonthly: "₹5,000",
    prepaidCredits: "₹6,000",
    includedMinutes: "~1,000 min",
    virtualNumbers: "2 included",
    overageRate: "Overage: ₹5.50/min",
    features: [
      { label: "AI Voice + Emotion Agent", included: true },
      { label: "Advanced Analytics Dashboard", included: true },
      { label: "All CRM Integrations", included: true },
      { label: "Priority Email & WhatsApp Support", included: true },
      { label: "2 Virtual Phone Numbers", included: true },
      { label: "Cloned Voice Included", included: true },
    ],
    ctaLabel: "Get Started",
    ctaType: "register",
  },
  {
    id: "scale",
    name: "Scale",
    badge: "Monthly commitment",
    audience: "Call centers & lead-gen teams with 100+ daily calls",
    priceMonthly: "₹14,000",
    prepaidCredits: "₹18,000",
    includedMinutes: "~3,000 min",
    virtualNumbers: "5 included",
    overageRate: "Overage: ₹5.00/min",
    features: [
      { label: "All AI Voice Models (Pro + Emotion)", included: true },
      { label: "Custom Voice Cloning", included: true },
      { label: "Dedicated Account Manager", included: true },
      { label: "Enterprise Security & SSO", included: true },
      { label: "5 Virtual Phone Numbers", included: true },
      { label: "Custom Integrations & Webhooks", included: true },
    ],
    ctaLabel: "Contact Sales",
    ctaType: "contact",
  },
];

export const payAsYouGoRateCard: RateCardRow[] = [
  { service: "AI Voice Agent", rate: "₹6.00 / min", category: "Standard AI" },
  { service: "AI Voice — With Emotion", rate: "₹8.00 / min", category: "Expressive AI" },
  { service: "AI Voice — Pro", rate: "₹7.50 / min", category: "Advanced AI" },
  { service: "AI Voice — Lite", rate: "₹4.00 / min", category: "Lightweight AI" },
  { service: "Cloned Voice", rate: "₹7.00 / min", category: "Custom Voice" },
  { service: "IVR Calls", rate: "₹4.00 / min", category: "Routing" },
  { service: "Web Call", rate: "₹5.50 / min", category: "Browser Voice" },
  { service: "VoIP / Human Call", rate: "₹2.50 / min", category: "Telephony" },
  { service: "Voicemail Pickup", rate: "₹1.25 / call", category: "Detection" },
  { service: "Virtual Number Rental", rate: "₹400 / month", category: "Numbering" },
];

export const pricingFaqs: PricingFaqItem[] = [
  {
    question: "How does Pay As You Go pricing work?",
    answer:
      "On Pay As You Go, you are charged per minute of actual AI voice usage at ₹6/min for standard AI Voice. You only pay for what you use — no monthly commitment required.",
  },
  {
    question: "What is included in each commitment tier?",
    answer:
      "Each tier includes prepaid calling credits and virtual phone numbers. Starter: ~333 min + 1 number. Growth: ~1,000 min + 2 numbers. Scale: ~3,000 min + 5 numbers. Unused credits roll over to the next month.",
  },
  {
    question: "What happens if I exceed my included minutes?",
    answer:
      "Usage beyond your plan minutes is charged at your plan's overage rate: Starter ₹6.00/min, Growth ₹5.50/min, Scale ₹5.00/min, with clear usage tracking.",
  },
  {
    question: "Can I switch plans later?",
    answer:
      "Yes, you can upgrade or downgrade at any time. Changes take effect at the start of your next billing cycle. Reach out to our support team for immediate upgrades.",
  },
  {
    question: "Can I cancel or request billing support?",
    answer:
      "Yes, you can cancel anytime before your next cycle or reach out to our team for billing assistance. Please review our Terms & Conditions for full billing and account terms.",
  },
  {
    question: "How quickly can a new account get started?",
    answer:
      "Standard self-serve provisioning via registration begins right away after account setup, while custom done-for-you workflows, integrations, and voice cloning are scheduled with our implementation team.",
  },
];

export interface PricingPackageFeature {
  label: string;
}

export interface PricingPackage {
  id: "startee" | "startee-yearly" | "pro" | "premium";
  name: string;
  popular?: boolean;
  audience: string;
  price: string;
  periodLabel: string;
  billingLine: string;
  usageLine: string;
  features: PricingPackageFeature[];
  ctaLabel: string;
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

export const pricingPackagesList: PricingPackage[] = [
  {
    id: "startee",
    name: "STARTEE",
    audience: "Perfect for teams getting started",
    price: "₹1,500",
    periodLabel: "for 1 month",
    billingLine: "Monthly plan · billed once",
    usageLine: "Usage from wallet · AI ₹6 · Emotion ₹8 / Pro ₹7.50 · IVR ₹4 /min",
    features: [
      { label: "Wallet credit with the plan" },
      { label: "AI Voice Agent @ ₹6.00/min" },
      { label: "With Emotion @ ₹8.00/min · Pro @ ₹7.50/min" },
      { label: "IVR @ ₹4.00/min · Web call @ ₹5.50/min" },
      { label: "Virtual number rental @ ₹400/month" },
      { label: "Call recording & summaries" },
      { label: "Email support" },
    ],
    ctaLabel: "Get Started",
  },
  {
    id: "startee-yearly",
    name: "STARTEE YEARLY",
    audience: "Best annual value for steady teams",
    price: "₹10,000",
    periodLabel: "for 1 year",
    billingLine: "Yearly plan · 12 months · ~₹833/mo",
    usageLine: "Same usage rates · deducted from wallet",
    features: [
      { label: "Everything in Startee" },
      { label: "Full 1-year (12-month) commitment" },
      { label: "Lowest effective monthly rate" },
      { label: "Priority support" },
    ],
    ctaLabel: "Get Started",
  },
  {
    id: "pro",
    name: "PRO",
    popular: true,
    audience: "Best for growing calling teams",
    price: "₹3,000",
    periodLabel: "for 3 months",
    billingLine: "Quarterly plan · wallet credit · billed once (+ GST)",
    usageLine: "Same usage rates · deducted from wallet",
    features: [
      { label: "Everything in Startee" },
      { label: "₹3,000 wallet credit for 3 months" },
      { label: "Voice broadcast campaigns" },
      { label: "Priority onboarding help" },
    ],
    ctaLabel: "Get Started",
  },
  {
    id: "premium",
    name: "PREMIUM",
    audience: "For teams scaling call volume",
    price: "₹6,000",
    periodLabel: "for 6 months",
    billingLine: "Half-yearly plan · billed once",
    usageLine: "Same usage rates · deducted from wallet",
    features: [
      { label: "Everything in Pro" },
      { label: "Full 6-month commitment" },
      { label: "Shared workspaces" },
      { label: "Priority support" },
    ],
    ctaLabel: "Get Started",
  },
];

export const payAsYouGoRateCard: RateCardRow[] = [
  { service: "AI Voice Agent", rate: "₹6.00 / min", category: "Standard AI" },
  {
    service: "AI Voice — With Emotion",
    rate: "₹8.00 / min",
    category: "Expressive AI",
  },
  { service: "AI Voice — Pro", rate: "₹7.50 / min", category: "Advanced AI" },
  {
    service: "AI Voice — Lite",
    rate: "₹4.00 / min",
    category: "Lightweight AI",
  },
  { service: "Cloned Voice", rate: "₹7.00 / min", category: "Custom Voice" },
  { service: "IVR Calls", rate: "₹4.00 / min", category: "Routing" },
  { service: "Web Call", rate: "₹5.50 / min", category: "Browser Voice" },
  { service: "VoIP / Human Call", rate: "₹2.50 / min", category: "Telephony" },
  { service: "Voicemail Pickup", rate: "₹1.25 / call", category: "Detection" },
  {
    service: "Virtual Number Rental",
    rate: "₹400 / month",
    category: "Numbering",
  },
];

export const pricingFaqs: PricingFaqItem[] = [
  {
    question: "How does Pay As You Go pricing work?",
    answer:
      "On Pay As You Go, you are charged per minute of actual AI voice usage at ₹6.00/min for standard AI Voice. You only pay for what you use — no long-term commitment required.",
  },
  {
    question: "How do wallet credits work across Startee, Pro, and Premium?",
    answer:
      "Each plan includes wallet billing for the selected commitment period — Startee (₹1,500 for 1 month), Pro (₹3,000 for 3 months), Premium (₹6,000 for 6 months), and Startee Yearly (₹10,000 for 1 year). Call usage and virtual number rentals are deducted from your wallet at the listed Rate Card rates.",
  },
  {
    question: "What per-minute rates apply to my calls?",
    answer:
      "Standard AI Voice Agent calls are billed at ₹6.00/min, AI Voice — Pro at ₹7.50/min, With Emotion at ₹8.00/min, AI Voice — Lite at ₹4.00/min, IVR at ₹4.00/min, Web calls at ₹5.50/min, and Virtual number rental at ₹400/month.",
  },
  {
    question: "Can I switch or upgrade plans later?",
    answer:
      "Yes, you can upgrade at any time as your calling volume grows. Reach out to our team if you need help moving from Startee to Pro, Premium, or Startee Yearly.",
  },
  {
    question: "Can I cancel or request billing support?",
    answer:
      "Yes, you can reach out to our team for billing assistance anytime. Please review our Terms & Conditions for full billing and account terms.",
  },
  {
    question: "How quickly can a new account get started?",
    answer:
      "Standard self-serve provisioning via registration begins right away after account setup, while custom done-for-you workflows, integrations, and voice cloning are scheduled with our implementation team.",
  },
];

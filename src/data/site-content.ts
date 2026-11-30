export interface ServiceItem {
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  capabilities: string[];
  idealFor: string;
  iconName:
    | "phone-incoming"
    | "phone-outgoing"
    | "user-check"
    | "calendar-check"
    | "headphones"
    | "repeat";
}

export interface IndustryItem {
  slug: string;
  name: string;
  headline: string;
  summary: string;
  useCases: string[];
  sampleFlow: {
    trigger: string;
    action: string;
    outcome: string;
  };
  iconName:
    | "building-2"
    | "heart-pulse"
    | "graduation-cap"
    | "shopping-bag"
    | "hotel"
    | "landmark";
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  details: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export type DemoLanguageMode = "english" | "hinglish" | "hindi";

export interface DemoTurn {
  speaker: "AI" | "Caller";
  text: string;
  timestamp: string;
}

export interface DemoScenario {
  id: string;
  industry: string;
  agentLabel: string;
  languageTag: string;
  callerLabel: string;
  summaryTitle: string;
  capturedFields: { label: string; value: string }[];
  transcripts: Record<DemoLanguageMode, DemoTurn[]>;
}

export const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "Solutions", href: "/solutions" },
  { label: "Industries", href: "/industries" },
  { label: "Pricing", href: "/pricing" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const businessProblems = [
  {
    title: "Missed customer calls",
    description:
      "Prospects who hear a busy tone or unanswered ring rarely wait around—they call the next business.",
  },
  {
    title: "Delayed responses to enquiries",
    description:
      "Web and ad leads go unanswered for hours while sales teams are tied up in meetings or manual dialing.",
  },
  {
    title: "Repetitive customer questions",
    description:
      "Staff spend hours answering the same questions about pricing, timings, availability, and order status.",
  },
  {
    title: "Leads going cold without follow-up",
    description:
      "Without timely reminders and structured callbacks, interested buyers lose momentum before speaking to your team.",
  },
  {
    title: "High operational costs",
    description:
      "Scaling round-the-clock phone coverage with manual teams alone strains budgets and training bandwidth.",
  },
  {
    title: "Limited availability outside business hours",
    description:
      "Evenings, weekends, and peak-hour surges leave genuine enquiries unattended until the next working day.",
  },
];

export const services: ServiceItem[] = [
  {
    slug: "inbound-calling-agents",
    title: "AI Inbound Calling Agents",
    shortDescription:
      "Answer incoming calls, understand customer requirements, respond to questions and route conversations.",
    fullDescription:
      "Every incoming call is answered promptly with a natural, brand-aligned voice. The agent greets callers, identifies intent, answers business-specific questions, captures details, and transfers urgent calls to your team when human intervention is needed.",
    capabilities: [
      "Immediate call pickup without hold queues",
      "Natural intent understanding and FAQ handling",
      "Context-aware routing to the right team member",
      "Structured post-call notes sent to your workflow",
    ],
    idealFor: "Businesses receiving high volumes of daily customer enquiries.",
    iconName: "phone-incoming",
  },
  {
    slug: "outbound-calling-agents",
    title: "AI Outbound Calling Agents",
    shortDescription:
      "Make automated outbound calls for lead follow-ups, customer outreach and reminders.",
    fullDescription:
      "Reach leads and existing customers proactively without overburdening your internal team. Qlenta builds outbound voice workflows for new lead callbacks, appointment confirmations, payment reminders, and reactivation outreach.",
    capabilities: [
      "Timely callbacks for inbound web and campaign enquiries",
      "Consistent outreach messaging tailored to your brand",
      "Automated scheduling and confirmation calls",
      "Structured call outcome tagging for every attempt",
    ],
    idealFor: "Sales and operations teams managing regular customer outreach.",
    iconName: "phone-outgoing",
  },
  {
    slug: "lead-qualification",
    title: "AI Lead Qualification",
    shortDescription:
      "Ask relevant questions, identify customer intent and capture important lead information.",
    fullDescription:
      "Instead of passing unverified numbers to your sales team, Qlenta agents ask your custom qualification questions—such as budget range, location, timeline, or service preference—and organize verified lead briefs for faster closing.",
    capabilities: [
      "Custom discovery questions matched to your sales process",
      "Intent identification and priority tagging",
      "Clean capture of name, requirement, and preferred callback window",
      "Direct handoff of qualified prospects to human closers",
    ],
    idealFor: "High-consideration services where speed and qualification matter.",
    iconName: "user-check",
  },
  {
    slug: "appointment-booking",
    title: "AI Appointment Booking",
    shortDescription:
      "Schedule appointments, confirm bookings and send reminders through supported integrations.",
    fullDescription:
      "Turn phone enquiries directly into confirmed calendar slots. Your AI voice agent checks available windows through configured calendar integrations, books the slot during the call, and triggers reminders to reduce no-shows.",
    capabilities: [
      "Real-time slot checking and booking during the call",
      "Rescheduling and cancellation handling",
      "Confirmation and reminder follow-ups",
      "Synced booking details for staff and customers",
    ],
    idealFor: "Clinics, consultancies, real estate teams, and education counsellors.",
    iconName: "calendar-check",
  },
  {
    slug: "customer-support",
    title: "AI Customer Support",
    shortDescription:
      "Handle frequently asked questions, provide information and escalate complex enquiries.",
    fullDescription:
      "Give customers fast, reliable answers on business hours, service details, policies, and status updates. When a query needs empathy, judgment, or account-level intervention, the agent escalates seamlessly to a human representative.",
    capabilities: [
      "Consistent answers grounded in your approved knowledge base",
      "Clear escalation rules for complex or sensitive issues",
      "24/7 availability across after-hours and peak periods",
      "Transcripts and issue summaries for your support team",
    ],
    idealFor: "Growing brands looking to improve response speed without losing care.",
    iconName: "headphones",
  },
  {
    slug: "follow-up-agents",
    title: "AI Follow-Up Agents",
    shortDescription:
      "Follow up with prospects, customers and enquiries based on configured workflows.",
    fullDescription:
      "Consistent follow-up separates missed enquiries from closed business. Qlenta configures rule-based follow-up agents that re-engage unanswered leads, confirm next steps, and keep your pipeline organized.",
    capabilities: [
      "Workflow-triggered callbacks after enquiries or missed calls",
      "Polite check-ins prior to scheduled visits or consultations",
      "Post-interaction feedback and status verification",
      "Clear summary logs after every follow-up touchpoint",
    ],
    idealFor: "Teams that want disciplined follow-up without manual chasing.",
    iconName: "repeat",
  },
];

export const industries: IndustryItem[] = [
  {
    slug: "real-estate",
    name: "Real Estate",
    headline: "Capture property interest while intent is highest.",
    summary:
      "Handle project enquiries from property portals and ad campaigns immediately, qualify buyer preferences, and book site visits automatically.",
    useCases: [
      "New property enquiry handling",
      "Lead qualification",
      "Site visit scheduling",
      "Property follow-ups",
    ],
    sampleFlow: {
      trigger: "Buyer submits an enquiry for a 3BHK project",
      action: "AI agent calls back, verifies budget & preferred configuration, and proposes site visit timings",
      outcome: "Confirmed Saturday visit & qualified buyer card sent to sales advisor",
    },
    iconName: "building-2",
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    headline: "Keep front-desk lines calm and patient bookings organized.",
    summary:
      "Assist clinics and diagnostic centers with routine appointment booking, timings, department details, and timely visit reminders.",
    useCases: [
      "Appointment scheduling",
      "Appointment reminders",
      "Patient enquiry handling",
      "Clinic information",
    ],
    sampleFlow: {
      trigger: "Patient calls clinic outside peak reception hours",
      action: "AI agent shares doctor availability, confirms preferred slot, and books the consultation",
      outcome: "Appointment scheduled and reminder workflow triggered",
    },
    iconName: "heart-pulse",
  },
  {
    slug: "education",
    name: "Education",
    headline: "Respond promptly to student and parent admission enquiries.",
    summary:
      "Share accurate course details, answer fee-structure or batch questions, follow up with applicants, and book counselling sessions.",
    useCases: [
      "Admission enquiries",
      "Course information",
      "Student follow-ups",
      "Counselling appointment scheduling",
    ],
    sampleFlow: {
      trigger: "Prospective student requests brochure and batch details",
      action: "AI agent shares program overview, captures academic background, and schedules a counsellor call",
      outcome: "Counselling slot booked with complete applicant context",
    },
    iconName: "graduation-cap",
  },
  {
    slug: "ecommerce",
    name: "E-commerce",
    headline: "Automate routine order calls and customer updates.",
    summary:
      "Confirm cash-on-delivery orders, address common delivery questions, and handle standard post-purchase support calls reliably.",
    useCases: [
      "Order confirmation",
      "Delivery-related enquiries",
      "Customer follow-ups",
      "Basic support",
    ],
    sampleFlow: {
      trigger: "New COD order placed on storefront",
      action: "AI agent places quick confirmation call, verifies delivery address, and notes preferred slot",
      outcome: "Order status updated before dispatch",
    },
    iconName: "shopping-bag",
  },
  {
    slug: "hospitality",
    name: "Hospitality",
    headline: "Deliver responsive guest communication around the clock.",
    summary:
      "Answer reservation enquiries, confirm bookings, share check-in or amenity details, and route special requests to your front desk.",
    useCases: [
      "Reservation enquiries",
      "Booking confirmations",
      "Customer assistance",
    ],
    sampleFlow: {
      trigger: "Guest calls regarding weekend availability and group dining",
      action: "AI agent answers facility questions, collects dates and party size, and confirms reservation details",
      outcome: "Booking summary logged for hospitality desk",
    },
    iconName: "hotel",
  },
  {
    slug: "financial-services",
    name: "Financial Services",
    headline: "Structured, polite customer communication at scale.",
    summary:
      "Manage general customer enquiries, share product information, and conduct structured payment reminder calls with clear escalation paths.",
    useCases: [
      "Customer enquiry handling",
      "Payment reminders",
      "Basic information calls",
    ],
    sampleFlow: {
      trigger: "Scheduled courtesy reminder ahead of due date",
      action: "AI agent shares due date details politely and transfers to an advisor if the customer requests assistance",
      outcome: "Call outcome logged with verified customer response",
    },
    iconName: "landmark",
  },
];

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Discover",
    description:
      "We understand your business, customer journey and communication requirements.",
    details: [
      "Audit inbound & outbound call scenarios",
      "Define brand tone, language needs & escalation rules",
      "Identify CRM, calendar & notification touchpoints",
    ],
  },
  {
    step: "02",
    title: "Build",
    description:
      "We design and customize an AI voice agent according to your business requirements.",
    details: [
      "Script conversational flows and objection handling",
      "Train responses on your approved business knowledge",
      "Test edge cases and natural dialogue pacing",
    ],
  },
  {
    step: "03",
    title: "Deploy",
    description:
      "We configure the voice agent, call flows and supported integrations.",
    details: [
      "Connect telephony routing and call handoff paths",
      "Configure supported CRM, webhook & calendar sync",
      "Verify live call quality and summary delivery",
    ],
  },
  {
    step: "04",
    title: "Optimize",
    description:
      "We monitor performance, review conversations and improve the agent based on results.",
    details: [
      "Review real call transcripts and caller feedback",
      "Refine prompts, routing logic & follow-up timing",
      "Adapt workflows as your offerings evolve",
    ],
  },
];

export const whyQlentaBenefits = [
  {
    title: "24/7 customer availability",
    description:
      "Be responsive during nights, weekends, and peak campaign spikes without missed rings.",
  },
  {
    title: "Natural conversational experiences",
    description:
      "Thoughtfully paced dialogue that sounds clear, courteous, and aligned with your brand.",
  },
  {
    title: "Custom-built business workflows",
    description:
      "Done-for-you conversation architecture built around how your business actually operates.",
  },
  {
    title: "Multilingual capabilities where supported",
    description:
      "Support for English, Hindi, Hinglish, and select regional languages depending on voice stack configuration.",
  },
  {
    title: "Faster lead response",
    description:
      "Engage new enquiries promptly while customer interest and context are still fresh.",
  },
  {
    title: "Scalable customer communication",
    description:
      "Handle fluctuating call demand smoothly without constantly hiring or retraining call staff.",
  },
  {
    title: "Human handoff when required",
    description:
      "Clear escalation rules ensure complex or high-priority conversations reach your team promptly.",
  },
  {
    title: "Business-focused implementation",
    description:
      "A dedicated agency team manages design, configuration, testing, and ongoing refinement.",
  },
];

export const integrationCategories = [
  {
    title: "CRM Systems",
    description:
      "Sync lead profiles, qualification notes, and call outcomes directly into your sales pipeline.",
    protocol: "Supported API & Connector Workflows",
  },
  {
    title: "WhatsApp",
    description:
      "Trigger post-call confirmations, location pins, or follow-up messages when configured with approved business channels.",
    protocol: "Post-Call Messaging Triggers",
  },
  {
    title: "Calendars & Appointment Tools",
    description:
      "Check slot availability and confirm bookings directly during live customer conversations.",
    protocol: "Scheduling Sync",
  },
  {
    title: "Business Communication Platforms",
    description:
      "Connect voice routing, call transfers, and internal team alerts to your existing phone setup.",
    protocol: "Telephony & Routing",
  },
  {
    title: "Webhooks & APIs",
    description:
      "Send structured JSON call summaries, transcripts, and event triggers to internal tools or automation hubs.",
    protocol: "REST Webhooks",
  },
  {
    title: "Lead Management Systems",
    description:
      "Capture web form leads instantly for outbound qualification and update lead stages automatically.",
    protocol: "Bidirectional Lead Sync",
  },
];

export const pricingPackages = [
  {
    tier: "STARTER",
    subtitle: "For small businesses that want to automate basic customer calls.",
    description:
      "Ideal for clinics, local service providers, and growing teams looking to stop missing inbound enquiries and answer common questions 24/7.",
    scope: [
      "Single dedicated AI voice agent workflow (Inbound or Outbound)",
      "Custom script & business FAQ knowledge setup",
      "Structured call summary notifications via email or webhook",
      "Human call transfer rules for priority enquiries",
      "Managed onboarding and initial testing",
    ],
    ctaLabel: "Get Started",
    ctaMode: "starter" as const,
    highlighted: false,
  },
  {
    tier: "GROWTH",
    subtitle:
      "For growing businesses that need lead qualification, follow-ups and appointment workflows.",
    description:
      "Designed for sales-driven teams in real estate, education, healthcare, and D2C that need structured qualification and calendar booking.",
    scope: [
      "Inbound + outbound follow-up voice workflows",
      "Custom lead qualification logic and intent tagging",
      "Calendar appointment booking & reminder workflows",
      "Supported CRM, WhatsApp, or webhook integration setup",
      "Ongoing prompt tuning and conversation review",
    ],
    ctaLabel: "Get Started",
    ctaMode: "growth" as const,
    highlighted: true,
  },
  {
    tier: "CUSTOM",
    subtitle:
      "For businesses requiring advanced workflows, multiple agents and custom integrations.",
    description:
      "Tailored agency architecture for multi-location businesses or teams with specialized routing, multilingual flows, and custom backend endpoints.",
    scope: [
      "Multiple specialized voice agents across departments",
      "Multilingual voice configurations where supported",
      "Custom API, ERP, or internal database workflow integration",
      "Dedicated implementation & optimization support",
      "Bespoke reporting and escalation architecture",
    ],
    ctaLabel: "Request Custom Quote",
    ctaMode: "custom" as const,
    highlighted: false,
  },
];

export const faqItems: FaqItem[] = [
  {
    question: "What is an AI voice agent?",
    answer:
      "An AI voice agent is an intelligent conversational system capable of handling natural spoken phone calls—understanding what a caller says, answering questions using your business information, collecting details, and triggering actions like booking appointments or routing calls.",
  },
  {
    question: "How does an AI voice agent work?",
    answer:
      "When a call starts, the voice agent listens to spoken audio, understands the caller's intent in real time, generates an accurate response based on your configured business rules, and replies in a natural voice while logging structured call notes.",
  },
  {
    question: "Can an AI voice agent answer incoming calls?",
    answer:
      "Yes. Qlenta builds inbound AI voice agents that answer incoming business calls 24/7, handle routine questions, qualify the caller's requirement, and route urgent conversations to your team.",
  },
  {
    question: "Can it make outbound calls?",
    answer:
      "Yes. Outbound AI voice agents can place automated follow-up calls for new enquiries, appointment reminders, order confirmations, and scheduled outreach workflows.",
  },
  {
    question: "Can it speak Hindi and other Indian languages?",
    answer:
      "Qlenta supports English, Hindi, and Hinglish, along with select Indian regional languages where supported by the underlying voice model and telephony configuration. During discovery, we test and verify voice quality for the exact language mix your customers speak.",
  },
  {
    question: "Can it qualify leads?",
    answer:
      "Yes. The agent can ask tailored discovery questions—such as requirement type, location, budget range, or timeline—and send a structured summary so your sales team prioritizes qualified prospects.",
  },
  {
    question: "Can it schedule appointments?",
    answer:
      "Yes. When connected to a supported calendar or booking system, the agent can check available slots during the call, confirm an appointment time, and trigger follow-up reminders.",
  },
  {
    question: "Can it integrate with my existing CRM?",
    answer:
      "In most cases, yes. Qlenta integrates with CRMs and lead management tools that offer APIs, native connectors, or webhook support. Specific integration feasibility is reviewed during your discovery consultation.",
  },
  {
    question: "How long does implementation take?",
    answer:
      "Implementation duration depends on workflow complexity, language configuration, and integration requirements. Simple single-agent setups are faster to launch, while multi-agent or custom API workflows take longer. We provide a clear schedule after scoping your requirements.",
  },
  {
    question: "Is the AI voice agent customizable?",
    answer:
      "Completely. Every Qlenta agent is custom-built around your business—from greeting style, tone, and qualification questions to fallback handling and integration mapping.",
  },
  {
    question: "Can customers speak to a human when required?",
    answer:
      "Yes. We configure clear escalation and warm-handoff triggers so callers requesting a human representative, or facing complex edge cases, are transferred or flagged for immediate callback.",
  },
  {
    question: "How much does an AI voice agent cost?",
    answer:
      "Because every implementation is tailored, Qlenta does not use a generic one-size-fits-all software price. Final pricing depends on expected call volume, required integrations, workflow complexity, and ongoing management scope. Request a quote to receive a transparent proposal.",
  },
];

export const demoScenarios: DemoScenario[] = [
  {
    id: "real-estate",
    industry: "Real Estate",
    agentLabel: "Qlenta Property Desk Agent",
    languageTag: "Indian English",
    callerLabel: "Prospective Buyer",
    summaryTitle: "Site Visit & Buyer Qualification",
    capturedFields: [
      { label: "Intent", value: "3 BHK Residential Enquiry" },
      { label: "Preferred Location", value: "West Corridor / Metro Access" },
      { label: "Scheduled Visit", value: "Saturday, 11:30 AM" },
      { label: "Routing", value: "Assigned to Senior Property Advisor" },
    ],
    transcripts: {
      english: [
        {
          speaker: "AI",
          timestamp: "00:02",
          text: "Good afternoon! Thank you for calling Horizon Living. I am Qlenta's virtual assistant. How may I help you today?",
        },
        {
          speaker: "Caller",
          timestamp: "00:08",
          text: "Hi, I saw your 3 BHK project listing online. Could you share the starting range and site visit timings?",
        },
        {
          speaker: "AI",
          timestamp: "00:14",
          text: "Certainly! Our 3 BHK residences start from the mid-premium segment with possession phases open for review. Are you looking for self-use or investment, and which day suits you for a guided visit?",
        },
        {
          speaker: "Caller",
          timestamp: "00:24",
          text: "I am looking for self-use. Would Saturday at 11:30 AM be available?",
        },
        {
          speaker: "AI",
          timestamp: "00:30",
          text: "Yes, Saturday at 11:30 AM is available. I have reserved your site visit slot and our property advisor will share the location details shortly.",
        },
      ],
      hinglish: [
        {
          speaker: "AI",
          timestamp: "00:02",
          text: "Namaste! Horizon Living mein call karne ke liye dhanyavaad. Main Qlenta ki virtual assistant hoon. Aaj main aapki kya madad kar sakti hoon?",
        },
        {
          speaker: "Caller",
          timestamp: "00:08",
          text: "Hello, maine aapka 3 BHK project online dekha tha. Mujhe price range aur site visit ke baare mein jaanna tha.",
        },
        {
          speaker: "AI",
          timestamp: "00:14",
          text: "Bilkul! Hamare 3 BHK homes mid-premium range se start hote hain. Kya aap yeh flat self-use ke liye dekh rahe hain ya investment ke liye, aur site visit ke liye kaunsa din best rahega?",
        },
        {
          speaker: "Caller",
          timestamp: "00:24",
          text: "Main self-use ke liye dekh raha hoon. Kya Saturday subah 11:30 AM ka slot available hai?",
        },
        {
          speaker: "AI",
          timestamp: "00:30",
          text: "Ji haan, Saturday subah 11:30 AM available hai. Maine aapka site visit slot book kar diya hai aur hamare advisor aapko location details share kar denge.",
        },
      ],
      hindi: [
        {
          speaker: "AI",
          timestamp: "00:02",
          text: "नमस्ते! होराइज़न लिविंग में कॉल करने के लिए धन्यवाद। मैं क्लेंटा की वर्चुअल असिस्टेंट हूँ। आज मैं आपकी क्या सहायता कर सकती हूँ?",
        },
        {
          speaker: "Caller",
          timestamp: "00:08",
          text: "नमस्ते, मैंने आपका 3 बीएचके प्रोजेक्ट ऑनलाइन देखा था। मुझे कीमत और साइट विजिट के बारे में जानकारी चाहिए।",
        },
        {
          speaker: "AI",
          timestamp: "00:14",
          text: "जी बिल्कुल! हमारे 3 बीएचके फ्लैट्स मिड-प्रीमियम श्रेणी से शुरू होते हैं। क्या आप यह घर स्वयं के रहने के लिए देख रहे हैं या निवेश के लिए, और साइट विजिट के लिए कौन सा दिन ठीक रहेगा?",
        },
        {
          speaker: "Caller",
          timestamp: "00:24",
          text: "मैं स्वयं के रहने के लिए देख रहा हूँ। क्या शनिवार सुबह साढ़े ग्यारह बजे का समय उपलब्ध है?",
        },
        {
          speaker: "AI",
          timestamp: "00:30",
          text: "जी हाँ, शनिवार सुबह साढ़े ग्यारह बजे का समय उपलब्ध है। मैंने आपकी साइट विजिट बुक कर दी है और हमारे सलाहकार जल्द ही आपसे लोकेशन साझा करेंगे।",
        },
      ],
    },
  },
  {
    id: "healthcare",
    industry: "Healthcare",
    agentLabel: "Qlenta Clinic Reception Agent",
    languageTag: "Indian English",
    callerLabel: "Patient",
    summaryTitle: "Consultation Scheduling",
    capturedFields: [
      { label: "Department", value: "Orthopedic Consultation" },
      { label: "Visit Type", value: "First-Time In-Clinic Visit" },
      { label: "Confirmed Slot", value: "Tomorrow, 4:15 PM" },
      { label: "Reminder", value: "Automated Confirmation Queued" },
    ],
    transcripts: {
      english: [
        {
          speaker: "AI",
          timestamp: "00:02",
          text: "Hello, you have reached CarePlus Clinic. I can help you book an appointment or answer clinic timing questions. How may I assist you?",
        },
        {
          speaker: "Caller",
          timestamp: "00:09",
          text: "I would like to book an orthopedic consultation for tomorrow evening if a slot is open.",
        },
        {
          speaker: "AI",
          timestamp: "00:15",
          text: "I would be happy to help with that. We have openings tomorrow at 4:15 PM and 6:00 PM. Which time suits you better?",
        },
        {
          speaker: "Caller",
          timestamp: "00:22",
          text: "4:15 PM works well for me.",
        },
        {
          speaker: "AI",
          timestamp: "00:27",
          text: "Your orthopedic consultation is booked for tomorrow at 4:15 PM. Please arrive 10 minutes early for registration.",
        },
      ],
      hinglish: [
        {
          speaker: "AI",
          timestamp: "00:02",
          text: "Namaste, CarePlus Clinic mein aapka swagat hai. Main appointment booking ya clinic timings mein aapki madad kar sakti hoon. Batayein kaise help karoon?",
        },
        {
          speaker: "Caller",
          timestamp: "00:09",
          text: "Mujhe kal shaam ke liye orthopedic doctor ka appointment book karna tha, agar slot khali ho toh.",
        },
        {
          speaker: "AI",
          timestamp: "00:15",
          text: "Zaroor! Kal shaam 4:15 PM aur 6:00 PM ke slots available hain. Aapke liye kaunsa time convenient rahega?",
        },
        {
          speaker: "Caller",
          timestamp: "00:22",
          text: "4:15 PM mere liye perfect rahega.",
        },
        {
          speaker: "AI",
          timestamp: "00:27",
          text: "Aapka orthopedic consultation kal 4:15 PM ke liye confirm ho gaya hai. Kripya registration ke liye 10 minute pehle clinic pahunch jayein.",
        },
      ],
      hindi: [
        {
          speaker: "AI",
          timestamp: "00:02",
          text: "नमस्ते, केयरप्लस क्लिनिक में आपका स्वागत है। मैं अपॉइंटमेंट बुक करने या क्लिनिक के समय की जानकारी देने में आपकी मदद कर सकती हूँ। बताइए, क्या सहायता करूँ?",
        },
        {
          speaker: "Caller",
          timestamp: "00:09",
          text: "मुझे कल शाम के लिए ऑर्थोपेडिक डॉक्टर का अपॉइंटमेंट बुक करना है, यदि समय उपलब्ध हो।",
        },
        {
          speaker: "AI",
          timestamp: "00:15",
          text: "जी बिल्कुल! कल शाम सवा चार बजे और छह बजे का समय उपलब्ध है। आपके लिए कौन सा समय सुविधाजनक रहेगा?",
        },
        {
          speaker: "Caller",
          timestamp: "00:22",
          text: "सवा चार बजे का समय मेरे लिए ठीक रहेगा।",
        },
        {
          speaker: "AI",
          timestamp: "00:27",
          text: "आपका ऑर्थोपेडिक परामर्श कल शाम सवा चार बजे के लिए बुक हो गया है। कृपया पंजीकरण के लिए दस मिनट पहले आएं।",
        },
      ],
    },
  },
  {
    id: "education",
    industry: "Education",
    agentLabel: "Qlenta Admissions Assistant",
    languageTag: "Indian English",
    callerLabel: "Applicant Parent",
    summaryTitle: "Admissions & Counselling Booking",
    capturedFields: [
      { label: "Program", value: "Data Science & AI Cohort" },
      { label: "Intake", value: "Upcoming Batch" },
      { label: "Counselling Call", value: "Thursday, 5:00 PM" },
      { label: "Status", value: "Qualified Admissions Lead" },
    ],
    transcripts: {
      english: [
        {
          speaker: "AI",
          timestamp: "00:02",
          text: "Welcome to Crest Academy Admissions Desk. I can share program details or schedule a counselling call. What course are you exploring?",
        },
        {
          speaker: "Caller",
          timestamp: "00:10",
          text: "We wanted details about the weekend Data Science batch and whether placement guidance is included.",
        },
        {
          speaker: "AI",
          timestamp: "00:17",
          text: "Our Data Science cohort runs live weekend sessions with hands-on projects and dedicated career mentorship. Shall I book a 15-minute call with an academic counsellor?",
        },
        {
          speaker: "Caller",
          timestamp: "00:26",
          text: "Yes, please book it for Thursday around 5:00 PM.",
        },
        {
          speaker: "AI",
          timestamp: "00:31",
          text: "Done! Your academic counselling call is scheduled for Thursday at 5:00 PM, and a summary has been shared with our admissions team.",
        },
      ],
      hinglish: [
        {
          speaker: "AI",
          timestamp: "00:02",
          text: "Crest Academy Admissions Desk mein aapka swagat hai. Main aapko course details de sakti hoon ya counsellor ke saath call schedule kar sakti hoon. Aap kaunsa program dekh rahe hain?",
        },
        {
          speaker: "Caller",
          timestamp: "00:10",
          text: "Humein weekend Data Science batch aur placement support ke baare mein details chahiye thi.",
        },
        {
          speaker: "AI",
          timestamp: "00:17",
          text: "Hamara Data Science cohort live weekend classes, real projects aur career mentorship ke saath aata hai. Kya main syllabus aur fees ke liye ek 15-minute counselling call book kar doon?",
        },
        {
          speaker: "Caller",
          timestamp: "00:26",
          text: "Haan ji, Thursday shaam 5 PM ke aas-paas book kar dijiye.",
        },
        {
          speaker: "AI",
          timestamp: "00:31",
          text: "Done! Aapki counselling call Thursday 5:00 PM ke liye schedule ho gayi hai aur summary hamari admissions team ko bhej di gayi hai.",
        },
      ],
      hindi: [
        {
          speaker: "AI",
          timestamp: "00:02",
          text: "क्रेस्ट एकेडमी एडमिशन डेस्क में आपका स्वागत है। मैं आपको कोर्स की जानकारी दे सकती हूँ या काउंसलर के साथ कॉल बुक कर सकती हूँ। आप किस कोर्स के बारे में जानना चाहते हैं?",
        },
        {
          speaker: "Caller",
          timestamp: "00:10",
          text: "हमें वीकेंड डेटा साइंस बैच और प्लेसमेंट मार्गदर्शन के बारे में जानकारी चाहिए थी।",
        },
        {
          speaker: "AI",
          timestamp: "00:17",
          text: "हमारा डेटा साइंस बैच लाइव वीकेंड कक्षाओं, प्रैक्टिकल प्रोजेक्ट्स और करियर मार्गदर्शन के साथ आता है। क्या मैं पाठ्यक्रम और फीस की जानकारी के लिए एक काउंसलिंग कॉल बुक कर दूँ?",
        },
        {
          speaker: "Caller",
          timestamp: "00:26",
          text: "जी हाँ, गुरुवार शाम पांच बजे के लिए बुक कर दीजिए।",
        },
        {
          speaker: "AI",
          timestamp: "00:31",
          text: "जी, आपकी काउंसलिंग कॉल गुरुवार शाम पांच बजे के लिए तय हो गई है और विवरण हमारी एडमिशन टीम को भेज दिया गया है।",
        },
      ],
    },
  },
  {
    id: "ecommerce",
    industry: "E-commerce",
    agentLabel: "Qlenta Order & Support Agent",
    languageTag: "Indian English",
    callerLabel: "Online Shopper",
    summaryTitle: "Order Verification & Delivery Support",
    capturedFields: [
      { label: "Call Purpose", value: "COD Confirmation & Slot Check" },
      { label: "Order Ref", value: "#ORD-4829 (Simulated)" },
      { label: "Delivery Window", value: "Weekday Afternoon" },
      { label: "Outcome", value: "Confirmed for Dispatch" },
    ],
    transcripts: {
      english: [
        {
          speaker: "AI",
          timestamp: "00:02",
          text: "Hello! This is a quick courtesy call from UrbanCraft Store regarding your recent order number 4829. Is this a good time to confirm your delivery details?",
        },
        {
          speaker: "Caller",
          timestamp: "00:09",
          text: "Yes, please go ahead. When is it expected to arrive?",
        },
        {
          speaker: "AI",
          timestamp: "00:15",
          text: "Once confirmed today, dispatch is scheduled within 24 hours with standard delivery in 2 to 3 business days. Shall I confirm this Cash on Delivery order?",
        },
        {
          speaker: "Caller",
          timestamp: "00:24",
          text: "Yes, confirmed. Afternoon delivery works best.",
        },
        {
          speaker: "AI",
          timestamp: "00:29",
          text: "Thank you! Your order is confirmed and your afternoon delivery preference has been noted. Have a great day!",
        },
      ],
      hinglish: [
        {
          speaker: "AI",
          timestamp: "00:02",
          text: "Namaste! Main UrbanCraft Store se bol rahi hoon, aapke order number 4829 ke baare mein. Kya abhi delivery details confirm karne ka sahi samay hai?",
        },
        {
          speaker: "Caller",
          timestamp: "00:09",
          text: "Haan ji, batayein. Yeh order kab tak deliver hoga?",
        },
        {
          speaker: "AI",
          timestamp: "00:15",
          text: "Aaj confirm hone par dispatch 24 hours mein ho jayega aur delivery 2 se 3 din mein mil jayegi. Kya main aapka Cash on Delivery order confirm kar doon?",
        },
        {
          speaker: "Caller",
          timestamp: "00:24",
          text: "Ji haan, confirm kar dijiye. Dopahar ke time delivery best rahegi.",
        },
        {
          speaker: "AI",
          timestamp: "00:29",
          text: "Dhanyavaad! Aapka order confirm ho gaya hai aur humne afternoon delivery preference note kar li hai. Aapka din shubh ho!",
        },
      ],
      hindi: [
        {
          speaker: "AI",
          timestamp: "00:02",
          text: "नमस्ते! मैं अर्बनक्राफ्ट स्टोर से आपके ऑर्डर नंबर 4829 की पुष्टि के लिए कॉल कर रही हूँ। क्या अभी डिलीवरी विवरण की पुष्टि करने का सही समय है?",
        },
        {
          speaker: "Caller",
          timestamp: "00:09",
          text: "जी हाँ, बताइए। यह ऑर्डर कब तक प्राप्त होगा?",
        },
        {
          speaker: "AI",
          timestamp: "00:15",
          text: "आज पुष्टि होने पर यह चौबीस घंटे में डिस्पैच हो जाएगा और दो से तीन कार्यदिवसों में डिलीवर हो जाएगा। क्या मैं आपका कैश ऑन डिलीवरी ऑर्डर कन्फर्म कर दूँ?",
        },
        {
          speaker: "Caller",
          timestamp: "00:24",
          text: "जी हाँ, कन्फर्म कर दीजिए। दोपहर के समय डिलीवरी उपयुक्त रहेगी।",
        },
        {
          speaker: "AI",
          timestamp: "00:29",
          text: "धन्यवाद! आपका ऑर्डर कन्फर्म हो गया है और दोपहर की डिलीवरी का समय दर्ज कर लिया गया है। आपका दिन शुभ हो!",
        },
      ],
    },
  },
];

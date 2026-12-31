import type { FaqItem } from "@/content/faq";

export type RoofingEventName =
  "demo_click" | "call_click" | "book_click" | "pricing_view" | "faq_open";

export const ROOFING_CONFIG = {
  brandName: "Incodet",
  productName: "Wyatt",
  demoCompany: "Bluestem Ridge Roofing",
  demoUrl: "https://roofing.incodet.com",
  bookingUrl: "/booking?service=ai-calling-agent",

  promoPill: "First 3 clients",
  promoMiddle: "$299 website · Wyatt $149/mo",
  promoEnd: "Get one month of Wyatt free with a website",

  websiteFirst3: 299,
  websiteRegular: 399,
  websiteCareMonthly: 49,

  agentFirst3Monthly: 149,
  agentRegularMonthly: 199,
  agentSetupStandalone: 149,
  includedMinutes: 300,
  overagePerMinute: 0.35,
  smsAlertsMonthly: 19,
  pilotDays: 14,

  avgRoofReplacement: 9511,
  avgRoofUrl: "https://angi.com/articles/how-much-does-roof-replacement-cost.htm",
  defaultMissedCalls: 4,
  defaultAvgJob: 9511,
  defaultCloseRatePct: 20,
} as const;

type AnalyticsWindow = Window & {
  dataLayer?: Array<Record<string, unknown>>;
  plausible?: (
    event: string,
    options?: { props?: Record<string, string | number | boolean> },
  ) => void;
  gtag?: (
    command: string,
    eventName: string,
    params?: Record<string, string | number | boolean>,
  ) => void;
};

export function trackRoofingEvent(
  event: RoofingEventName,
  payload: Record<string, string | number | boolean> = {},
): void {
  if (typeof window === "undefined") return;
  try {
    window.dispatchEvent(
      new CustomEvent("incodet:roofing-event", {
        detail: { event, page: "/roofing", ...payload },
      }),
    );
    const w = window as AnalyticsWindow;
    if (Array.isArray(w.dataLayer)) {
      w.dataLayer.push({ event: `roofing_${event}`, ...payload });
    }
    if (typeof w.plausible === "function") {
      w.plausible(`roofing_${event}`, { props: payload });
    }
    if (typeof w.gtag === "function") {
      w.gtag("event", `roofing_${event}`, payload);
    }
  } catch {
    // Analytics must never interrupt navigation or user actions.
  }
}

export function calculateRoofingMissedLoss(
  missedPerMonth: number,
  averageJob: number,
  closeRatePct: number,
): number {
  const safeCalls = Number.isFinite(missedPerMonth) ? Math.max(0, missedPerMonth) : 0;
  const safeJob = Number.isFinite(averageJob) ? Math.max(0, averageJob) : 0;
  const safeClose = Number.isFinite(closeRatePct) ? Math.min(100, Math.max(0, closeRatePct)) : 0;
  return Math.round(safeCalls * safeJob * (safeClose / 100));
}

export function formatUsdWhole(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return `$${new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(safe)}`;
}

export interface RoofingPainCard {
  id: "on-roof" | "storm-day" | "shared-leads" | "quiet-estimates";
  title: string;
  detail: string;
}

export const roofingPainCards: RoofingPainCard[] = [
  {
    id: "on-roof",
    title: "On a roof, phone ringing",
    detail:
      "You're up on a pitch measuring. You can't grab every ring, so homeowners call the next roofer.",
  },
  {
    id: "storm-day",
    title: "Storm day overload",
    detail:
      "After hail or high wind, calls come in faster than anyone can answer. Every missed one is an estimate someone else gets.",
  },
  {
    id: "shared-leads",
    title: "Shared leads",
    detail:
      "When a lead goes to several pros at once, the first company that answers calmly usually wins the inspection.",
  },
  {
    id: "quiet-estimates",
    title: "Estimates gone quiet",
    detail:
      "Quotes go out and nobody checks in. Homeowners often sign with whoever follows up first.",
  },
];

export interface RoofingStatItem {
  value: string;
  text: string;
  sources: { label: string; href: string }[];
}

export const roofingCallStats: RoofingStatItem[] = [
  {
    value: "27% to 48%",
    text: "of inbound calls to home service businesses go unanswered.",
    sources: [
      {
        label: "Invoca 2024",
        href: "https://invoca.com/blog/how-much-missed-sales-calls-cost-home-services-businesses",
      },
      {
        label: "Invoca 2026",
        href: "https://invoca.com/reports/the-invoca-home-services-lead-conversion-benchmarks-report-2026",
      },
    ],
  },
  {
    value: "97% vs 66%",
    text: "Owners guessed they answered 97% of calls. The measured rate was 66%.",
    sources: [
      {
        label: "Service Direct, 2019",
        href: "https://blog.servicedirect.com/home-service-call-performance-report",
      },
    ],
  },
  {
    value: "Under 3%",
    text: "of callers sent to voicemail leave a message.",
    sources: [
      {
        label: "Invoca 2024",
        href: "https://invoca.com/blog/how-much-missed-sales-calls-cost-home-services-businesses",
      },
    ],
  },
  {
    value: "55%",
    text: "of businesses don't ask the caller to book.",
    sources: [
      {
        label: "Invoca 2026",
        href: "https://invoca.com/reports/the-invoca-home-services-lead-conversion-benchmarks-report-2026",
      },
    ],
  },
];

export interface RoofingHowStep {
  number: string;
  title: string;
  detail: string;
}

export const roofingHowSteps: RoofingHowStep[] = [
  {
    number: "01",
    title: "Forward unanswered calls",
    detail: "Keep your current number. Only missed, busy or after-hours calls roll over to Wyatt.",
  },
  {
    number: "02",
    title: "Wyatt answers as your assistant",
    detail:
      "Tuned to your service area, pricing rules and hours. Same rules on phone and website chat.",
  },
  {
    number: "03",
    title: "Urgent transfer or booking",
    detail:
      "Active leaks get simple steps to limit damage and a live transfer to your on-call cell, if you turn it on. Inspections and estimates book or request a window.",
  },
  {
    number: "04",
    title: "You get details and confirm",
    detail:
      "A clean alert lands on your phone with name, phone, address, roof problem, insurance claim status and requested time.",
  },
];

export const roofingOwnerSample = {
  urgency: "ACTIVE LEAK",
  alertLine:
    "ACTIVE LEAK, Priya Natarajan, 830-555-0129, 305 Hilltop Rd Boerne TX, water dripping in upstairs bedroom after storm, today requested",
  callerName: "Priya Natarajan",
  callerPhone: "830-555-0129",
  address: "305 Hilltop Rd, Boerne, TX",
  channel: "After-hours call · 6:42 AM",
  summaryPoints: [
    "Confirmed property is in service ZIP 78006",
    "Advised a bucket under the drip and staying off the roof",
    "Tried on-call transfer (no answer), escalated right away",
    "Captured note: shingles missing on north side, insurance claim not filed yet",
  ],
  bookingType: "Storm Damage Inspection",
  bookingDate: "Today · 1:00 PM to 3:00 PM",
  bookingLocation: "Boerne, TX · ZIP 78006",
  bookingStatus: "Pending owner confirmation",
} as const;

export interface RoofingDemoScenario {
  id: string;
  tag: string;
  title: string;
  prompt: string;
  whatToWatch: string;
}

export const roofingDemoScenarios: RoofingDemoScenario[] = [
  {
    id: "leak-after-storm",
    tag: "Urgent",
    title: "Leak after a storm",
    prompt:
      'Say: "Hi, the storm last night tore off some shingles and water is dripping into our bedroom in Boerne."',
    whatToWatch:
      "Calm damage-limiting steps, address capture, urgency flagging and on-call escalation.",
  },
  {
    id: "replacement-price",
    tag: "Routine",
    title: "Replacement price",
    prompt: 'Say: "Roughly how much does a new roof cost for a 2,000 square foot house?"',
    whatToWatch: "Stays inside your approved pricing rules and offers to book an inspection.",
  },
  {
    id: "book-estimate",
    tag: "Booking",
    title: "Book an estimate",
    prompt: 'Say: "Can someone come look at our roof this week? We\'re at 512 Ranch Rd."',
    whatToWatch:
      "Collects name, phone, address, ZIP, roof age, insurance claim status and preferred window.",
  },
];

export interface RoofingCompareRow {
  feature: string;
  diy: string;
  human: string;
  incodet: string;
}

export const roofingCompareRows: RoofingCompareRow[] = [
  {
    feature: "Setup",
    diy: "You build it alone",
    human: "Email scripts back and forth",
    incodet: "Done for you",
  },
  {
    feature: "Roofing tuning",
    diy: "Generic template",
    human: "General operators",
    incodet: "Built for storm days, leaks and estimate requests",
  },
  {
    feature: "Booking",
    diy: "Extra tools needed",
    human: "Takes a message",
    incodet: "Books slot or requests window",
  },
  {
    feature: "Alerts",
    diy: "Raw app log",
    human: "Basic email summary",
    incodet: "Structured alert on your phone",
  },
  {
    feature: "Support",
    diy: "Help docs only",
    human: "Ticket queue",
    incodet: "We maintain it for you",
  },
  {
    feature: "Price",
    diy: "$49 to $129/mo + your time",
    human: "$255 to $740/mo",
    incodet: "$149/mo first 3 · $199 regular",
  },
];

export const roofingFaqs: FaqItem[] = [
  {
    question: "Does Wyatt sound robotic?",
    answer:
      "No. Natural conversation, no 'press 1' menus. Try the live demo at roofing.incodet.com and interrupt him mid-sentence.",
  },
  {
    question: "We already have an answering service. Why switch?",
    answer:
      "Human services usually run $255 to $740 a month and just take messages. Wyatt checks your service area, asks about roof age and insurance claims, and books inspections.",
  },
  {
    question: "What happens on a storm day when calls pile up?",
    answer:
      "Every call that rolls over gets answered by Wyatt, so homeowners don't hit voicemail while your crews are on roofs.",
  },
  {
    question: "Does it work with Jobber or Housecall Pro?",
    answer:
      "Wyatt books into standard calendars (like Google Calendar) or sends structured alerts your office drops straight into Jobber or Housecall Pro.",
  },
  {
    question: "Can urgent calls transfer to me live?",
    answer:
      "Yes. Turn on live transfer and Wyatt tries your on-call cell first on active leaks, then sends an urgent alert if nobody picks up.",
  },
  {
    question: "Can you follow up on estimates and ask for reviews?",
    answer:
      "Yes. We can send polite follow-up texts on estimates that haven't been signed, and a review request after every finished job, sent to every customer.",
  },
  {
    question: "How do recording and consent work?",
    answer:
      "Wyatt introduces himself as your automated assistant and plays a brief disclosure when recording is on, matched to your state rules.",
  },
  {
    question: "Can Wyatt answer in Spanish?",
    answer:
      "Yes. Bilingual English and Spanish coverage can be turned on during onboarding, based on your service area.",
  },
  {
    question: "Does Wyatt make cold outbound calls?",
    answer:
      "No. Only inbound overflow and after-hours calls, web chat, and callbacks the caller asks for.",
  },
  {
    question: "How does the free month of Wyatt work?",
    answer:
      "Buy a website and try Wyatt for one month free. We waive the setup fee. If you keep Wyatt after the trial, the first 3 clients pay $149/month. The regular rate is $199/month. You can keep your website without Wyatt.",
  },
  {
    question: "Is there a contract?",
    answer:
      "No contract, cancel anytime. If you only need the agent, ask about our 14-day overflow pilot with a written usage cap.",
  },
  {
    question: "Who owns our website and domain?",
    answer: "You own both your website and domain outright.",
  },
];

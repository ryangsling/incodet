import type { FaqItem } from "@/content/faq";

export type PlumbingEventName =
  "demo_click" | "call_click" | "book_click" | "pricing_view" | "faq_open";

export const PLUMBING_CONFIG = {
  brandName: "Incodet",
  productName: "Ellis",
  demoCompany: "Cedar Gauge Plumbing",
  demoUrl: "https://plumbing.incodet.com",
  bookingUrl: "/booking?service=ai-calling-agent",

  promoPill: "First 3 clients",
  promoMiddle: "$299 website · Ellis $149/mo",
  promoEnd: "Get one month of Ellis free with a website",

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

  avgCallLow: 300,
  avgCallHigh: 500,
  avgCallRangeUrl:
    "https://www.pmmag.com/articles/107694-the-hidden-cost-of-missed-calls-for-plumbers",
  defaultMissedCalls: 3,
  defaultAvgJob: 400,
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

export function trackPlumbingEvent(
  event: PlumbingEventName,
  payload: Record<string, string | number | boolean> = {},
): void {
  if (typeof window === "undefined") return;
  try {
    window.dispatchEvent(
      new CustomEvent("incodet:plumbing-event", {
        detail: { event, page: "/plumbing", ...payload },
      }),
    );
    const w = window as AnalyticsWindow;
    if (Array.isArray(w.dataLayer)) {
      w.dataLayer.push({ event: `plumbing_${event}`, ...payload });
    }
    if (typeof w.plausible === "function") {
      w.plausible(`plumbing_${event}`, { props: payload });
    }
    if (typeof w.gtag === "function") {
      w.gtag("event", `plumbing_${event}`, payload);
    }
  } catch {
    // Analytics must never interrupt navigation or user actions.
  }
}

export function calculateMissedCallLoss(missedPerWeek: number, averageJob: number): number {
  const safeCalls = Number.isFinite(missedPerWeek) ? Math.max(0, missedPerWeek) : 0;
  const safeJob = Number.isFinite(averageJob) ? Math.max(0, averageJob) : 0;
  return Math.round(safeCalls * safeJob * 4.33);
}

export function formatUsdWhole(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return `$${new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(safe)}`;
}

export interface PlumbingPainCard {
  id: "under-sink" | "after-hours" | "shared-leads" | "office-overloaded";
  title: string;
  detail: string;
}

export const plumbingPainCards: PlumbingPainCard[] = [
  {
    id: "under-sink",
    title: "Under a sink, phone ringing",
    detail:
      "You're under a sink or in a crawl space. You can't grab every ring, so homeowners call the next plumber.",
  },
  {
    id: "after-hours",
    title: "After-hours voicemail",
    detail:
      "A family with water coming through the ceiling at 2am won't leave a voicemail and wait until morning.",
  },
  {
    id: "shared-leads",
    title: "Shared leads",
    detail:
      "When a lead goes to several pros at once, the first shop that answers calmly usually wins the job.",
  },
  {
    id: "office-overloaded",
    title: "Office overloaded",
    detail:
      "Most owner-led shops juggle phones between jobs. A full-time dispatcher costs more than most can carry.",
  },
];

export interface PlumbingStatItem {
  value: string;
  text: string;
  sources: { label: string; href: string }[];
}

export const plumbingCallStats: PlumbingStatItem[] = [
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
    value: "26% to 9%",
    text: "Shops with fewer than 5 techs book about 26% of calls in the day and 9% after 6pm.",
    sources: [
      {
        label: "ServiceTitan",
        href: "https://www.servicetitan.com/blog/data-call-booking-rates",
      },
    ],
  },
];

export interface PlumbingHowStep {
  number: string;
  title: string;
  detail: string;
}

export const plumbingHowSteps: PlumbingHowStep[] = [
  {
    number: "01",
    title: "Forward unanswered calls",
    detail: "Keep your current number. Only missed, busy or after-hours calls roll over to Ellis.",
  },
  {
    number: "02",
    title: "Ellis answers as your assistant",
    detail:
      "Tuned to your service area, pricing rules and hours. Same rules on phone and website chat.",
  },
  {
    number: "03",
    title: "Urgent transfer or booking",
    detail:
      "Burst pipes, sewer backups and no water get shutoff steps and a live transfer to your on-call cell, if you turn it on. Routine repairs and drain cleaning book or request a window.",
  },
  {
    number: "04",
    title: "You get details and confirm",
    detail:
      "A clean alert lands on your phone with name, phone, address, problem, urgency and requested time.",
  },
];

export const plumbingOwnerSample = {
  urgency: "BURST PIPE",
  alertLine:
    "BURST PIPE, Jordan Brooks, 919-555-0163, 17 Dogwood Ln Raleigh NC, water through kitchen ceiling, first slot requested",
  callerName: "Jordan Brooks",
  callerPhone: "919-555-0163",
  address: "17 Dogwood Ln, Raleigh, NC",
  channel: "After-hours call · 2:06 AM",
  summaryPoints: [
    "Confirmed property is in service ZIP 27609",
    "Walked caller through shutting off the main water valve",
    "Tried on-call transfer (no answer), escalated right away",
    "Captured note: main shutoff is in the garage",
  ],
  bookingType: "Emergency Leak Repair",
  bookingDate: "Today · 7:00 AM to 9:00 AM",
  bookingLocation: "Raleigh, NC · ZIP 27609",
  bookingStatus: "Pending owner confirmation",
} as const;

export interface PlumbingDemoScenario {
  id: string;
  tag: string;
  title: string;
  prompt: string;
  whatToWatch: string;
}

export const plumbingDemoScenarios: PlumbingDemoScenario[] = [
  {
    id: "burst-pipe-night",
    tag: "Urgent",
    title: "Burst pipe at night",
    prompt:
      'Say: "Hi, it\'s late and water is spraying from a pipe under my kitchen sink in Raleigh."',
    whatToWatch: "Calm shutoff steps, address capture, urgency flagging and on-call escalation.",
  },
  {
    id: "water-heater-price",
    tag: "Routine",
    title: "Water heater price",
    prompt: 'Say: "How much do you charge to replace a 50-gallon water heater?"',
    whatToWatch: "Stays inside your approved pricing rules and offers to check availability.",
  },
  {
    id: "book-tomorrow",
    tag: "Booking",
    title: "Book tomorrow",
    prompt:
      'Say: "Can someone come out tomorrow morning? Our kitchen drain is clogged. We\'re at 88 Longleaf St."',
    whatToWatch: "Collects name, phone, address, ZIP, problem and preferred window.",
  },
];

export interface PlumbingCompareRow {
  feature: string;
  diy: string;
  human: string;
  incodet: string;
}

export const plumbingCompareRows: PlumbingCompareRow[] = [
  {
    feature: "Setup",
    diy: "You build it alone",
    human: "Email scripts back and forth",
    incodet: "Done for you",
  },
  {
    feature: "Plumbing tuning",
    diy: "Generic template",
    human: "General operators",
    incodet: "Built for leaks, backups and after-hours calls",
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

export const plumbingFaqs: FaqItem[] = [
  {
    question: "Does Ellis sound robotic?",
    answer:
      "No. Natural conversation, no 'press 1' menus. Try the live demo at plumbing.incodet.com and interrupt him mid-sentence.",
  },
  {
    question: "We already have an answering service. Why switch?",
    answer:
      "Human services usually run $255 to $740 a month and just take messages. Ellis checks your service area, gives shutoff steps on leaks, and books or requests windows.",
  },
  {
    question: "Does it work with Jobber or Housecall Pro?",
    answer:
      "Ellis books into standard calendars (like Google Calendar) or sends structured alerts your office drops straight into Jobber or Housecall Pro.",
  },
  {
    question: "Can urgent calls transfer to me live?",
    answer:
      "Yes. Turn on live transfer and Ellis tries your on-call cell first on burst pipes and backups, then sends an urgent alert if nobody picks up.",
  },
  {
    question: "How do recording and consent work?",
    answer:
      "Ellis introduces himself as your automated assistant and plays a brief disclosure when recording is on, matched to your state rules.",
  },
  {
    question: "Can Ellis answer in Spanish?",
    answer:
      "Yes. Bilingual English and Spanish coverage can be turned on during onboarding, based on your service area.",
  },
  {
    question: "Does Ellis make cold outbound calls?",
    answer:
      "No. Only inbound overflow and after-hours calls, web chat, and callbacks the caller asks for.",
  },
  {
    question: "How does the free month of Ellis work?",
    answer:
      "Buy a website and try Ellis for one month free. We waive the setup fee. If you keep Ellis after the trial, the first 3 clients pay $149/month. The regular rate is $199/month. You can keep your website without Ellis.",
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

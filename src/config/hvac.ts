import type { FaqItem } from "@/content/faq";

export type HvacEventName =
  "demo_click" | "call_click" | "book_click" | "pricing_view" | "faq_open";

export const HVAC_CONFIG = {
  brandName: "Incodet",
  productName: "Wyatt",
  demoCompany: "Bluestem Ridge Heating & Air",
  demoUrl: "https://hvac.incodet.com",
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

  avgRepair: 350,
  avgFurnaceReplacement: 4500,
  avgRepairUrl: "https://www.angi.com/articles/how-much-hvac-repair-cost.htm",
  avgFurnaceUrl:
    "https://invoca.com/blog/how-much-missed-sales-calls-cost-home-services-businesses",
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

export function trackHvacEvent(
  event: HvacEventName,
  payload: Record<string, string | number | boolean> = {},
): void {
  if (typeof window === "undefined") return;
  try {
    window.dispatchEvent(
      new CustomEvent("incodet:hvac-event", {
        detail: { event, page: "/hvac", ...payload },
      }),
    );
    const w = window as AnalyticsWindow;
    if (Array.isArray(w.dataLayer)) {
      w.dataLayer.push({ event: `hvac_${event}`, ...payload });
    }
    if (typeof w.plausible === "function") {
      w.plausible(`hvac_${event}`, { props: payload });
    }
    if (typeof w.gtag === "function") {
      w.gtag("event", `hvac_${event}`, payload);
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

export interface HvacPainCard {
  id: "attic" | "after-hours" | "shared-leads" | "heat-wave";
  title: string;
  detail: string;
}

export const hvacPainCards: HvacPainCard[] = [
  {
    id: "attic",
    title: "Up in an attic, phone ringing",
    detail:
      "You're on a ladder or under a unit. You can't grab every ring, so homeowners call the next company.",
  },
  {
    id: "after-hours",
    title: "After-hours voicemail",
    detail:
      "A family with no heat on a freezing night won't leave a voicemail and wait until morning.",
  },
  {
    id: "shared-leads",
    title: "Shared leads",
    detail:
      "When a lead goes to several pros at once, the first shop that answers calmly usually wins the job.",
  },
  {
    id: "heat-wave",
    title: "First heat wave",
    detail:
      "Calls pile up on the hottest and coldest days, exactly when your techs have no time to answer.",
  },
];

export interface HvacStatItem {
  value: string;
  text: string;
  sources: { label: string; href: string }[];
}

export const hvacCallStats: HvacStatItem[] = [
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
    value: "9.8% to 14.1%",
    text: "of residential HVAC calls come in after hours, peaking 5 to 9pm in summer.",
    sources: [
      {
        label: "ServiceTitan, 2025",
        href: "https://www.servicetitan.com/toolbox/state-of-the-trades/trends/hvac-summer-after-hours-call-spike",
      },
    ],
  },
];

export interface HvacHowStep {
  number: string;
  title: string;
  detail: string;
}

export const hvacHowSteps: HvacHowStep[] = [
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
      "No heat in a freeze or no AC in a heat wave can transfer live to your on-call cell, if you turn it on. Repairs and tune-ups book or request a window.",
  },
  {
    number: "04",
    title: "You get details and confirm",
    detail:
      "A clean alert lands on your phone with name, phone, address, problem, urgency and requested time.",
  },
];

export const hvacOwnerSample = {
  urgency: "NO HEAT",
  alertLine:
    "NO HEAT, Marcus Reyes, 830-555-0187, 48 Live Oak Dr Boerne TX, furnace not starting, kids at home, tonight requested",
  callerName: "Marcus Reyes",
  callerPhone: "830-555-0187",
  address: "48 Live Oak Dr, Boerne, TX",
  channel: "After-hours call · 9:14 PM",
  summaryPoints: [
    "Confirmed property is in service ZIP 78006",
    "Thermostat set to heat and breaker checked, furnace still not starting",
    "Tried on-call transfer (no answer), escalated right away",
    "Captured note: gas furnace, about 12 years old",
  ],
  bookingType: "Emergency No-Heat Repair",
  bookingDate: "Tomorrow · 7:00 AM to 9:00 AM",
  bookingLocation: "Boerne, TX · ZIP 78006",
  bookingStatus: "Pending owner confirmation",
} as const;

export interface HvacDemoScenario {
  id: string;
  tag: string;
  title: string;
  prompt: string;
  whatToWatch: string;
}

export const hvacDemoScenarios: HvacDemoScenario[] = [
  {
    id: "no-heat-night",
    tag: "Urgent",
    title: "No heat at night",
    prompt:
      "Say: \"Hi, it's late, our furnace stopped and the house is getting cold. We're in Boerne.\"",
    whatToWatch:
      "Calm troubleshooting questions, address capture, urgency flagging and on-call escalation.",
  },
  {
    id: "tune-up-price",
    tag: "Routine",
    title: "Tune-up price",
    prompt: 'Say: "How much do you charge for a spring AC tune-up?"',
    whatToWatch: "Stays inside your approved pricing rules and offers to check availability.",
  },
  {
    id: "book-tomorrow",
    tag: "Booking",
    title: "Book tomorrow",
    prompt:
      'Say: "Can someone come out tomorrow morning? The AC is blowing warm air. We\'re at 210 Cypress Bend."',
    whatToWatch: "Collects name, phone, address, ZIP, system type and preferred window.",
  },
];

export interface HvacCompareRow {
  feature: string;
  diy: string;
  human: string;
  incodet: string;
}

export const hvacCompareRows: HvacCompareRow[] = [
  {
    feature: "Setup",
    diy: "You build it alone",
    human: "Email scripts back and forth",
    incodet: "Done for you",
  },
  {
    feature: "HVAC tuning",
    diy: "Generic template",
    human: "General operators",
    incodet: "Built for no-heat, no-AC and after-hours calls",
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

export const hvacFaqs: FaqItem[] = [
  {
    question: "Does Wyatt sound robotic?",
    answer:
      "No. Natural conversation, no 'press 1' menus. Try the live demo at hvac.incodet.com and interrupt him mid-sentence.",
  },
  {
    question: "We already have an answering service. Why switch?",
    answer:
      "Human services usually run $255 to $740 a month and just take messages. Wyatt checks your service area, asks the right HVAC questions, and books or requests windows.",
  },
  {
    question: "Does it work with ServiceTitan, Jobber or Housecall Pro?",
    answer:
      "Wyatt books into standard calendars (like Google Calendar) or sends structured alerts your office drops straight into ServiceTitan, Jobber or Housecall Pro.",
  },
  {
    question: "Can urgent calls transfer to me live?",
    answer:
      "Yes. Turn on live transfer and Wyatt tries your on-call cell first for the emergencies you pick, like no heat in a freeze, then sends an urgent alert if nobody picks up.",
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

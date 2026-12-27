import type { FaqItem } from "@/content/faq";

export type SepticEventName =
  "demo_click" | "call_click" | "book_click" | "pricing_view" | "faq_open";

/**
 * Editable configuration for the /septic landing page.
 * Update foundingSpotsLeft, offerEndsIso, demoPhone, or bookingUrl here without touching layout code.
 */
export const SEPTIC_CONFIG = {
  brandName: "Incodet",
  productName: "Wyatt",
  demoCompany: "Bluestem Ridge Septic",
  demoUrl: "https://septic.incodet.com",
  /**
   * Optional dedicated US phone number for the Wyatt voice demo (e.g. "+18305550199").
   * Leave empty until connected; "Call Demo" links will route to the live web demo instead of a fake number.
   */
  demoPhone: "",
  demoPhoneDisplay: "",
  bookingUrl: "/booking?service=ai-calling-agent",

  // New Year Founding Offer — editable spots & deadline (US Central CST UTC-6)
  offerLabel: "New Year Founding Offer",
  offerEndsLabel: "ends Jan 1",
  offerEndsIso: "2027-01-01T00:00:00-06:00",
  foundingSpotsTotal: 10,
  foundingSpotsLeft: 6,
  foundingLockMonths: 12,
  pilotWaiverSpots: 5,
  pilotDays: 14,

  // Exact pricing — DO NOT ALTER without owner approval
  agentListMonthly: 199,
  agentFoundingMonthly: 149,
  includedMinutes: 300,
  overagePerMinute: 0.35,

  setupExisting: 149,
  setupWithWebsite: 99,

  websiteStandard: 499,
  websiteTemplate: 399,
  websiteCareMonthly: 49,

  // Bundle: $499 website + $99 setup with our website = $598 one-time standard
  bundleOneTimeStandard: 598,

  smsAlertsMonthly: 19,

  // Market reference numbers
  avgPumpOutJob: 423,
  diyRange: "$49–$129/mo",
  humanAnsweringRange: "$255–$740/mo",
  dispatcherAnnual: "~$50k/yr",
} as const;

export interface OfferCountdown {
  expired: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export function getOfferCountdown(
  nowMs: number,
  endIso: string = SEPTIC_CONFIG.offerEndsIso,
): OfferCountdown {
  const targetMs = Date.parse(endIso);
  const diffMs = targetMs - nowMs;
  if (!Number.isFinite(diffMs) || diffMs <= 0) {
    return { expired: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { expired: false, days, hours, minutes, seconds };
}

export const getDemoCallHref = () => {
  const digits = SEPTIC_CONFIG.demoPhone.replace(/[^\d+]/g, "");
  return digits ? `tel:${digits}` : SEPTIC_CONFIG.demoUrl;
};

export const isDemoCallDirectPhone = () => Boolean(SEPTIC_CONFIG.demoPhone.replace(/\D/g, ""));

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

/**
 * Fires lightweight client analytics events for /septic interactions.
 * Never throws and adds no visible telemetry UI.
 */
export function trackSepticEvent(
  event: SepticEventName,
  payload: Record<string, string | number | boolean> = {},
): void {
  if (typeof window === "undefined") return;
  try {
    window.dispatchEvent(
      new CustomEvent("incodet:septic-event", {
        detail: { event, page: "/septic", ...payload },
      }),
    );
    const w = window as AnalyticsWindow;
    if (Array.isArray(w.dataLayer)) {
      w.dataLayer.push({ event: `septic_${event}`, ...payload });
    }
    if (typeof w.plausible === "function") {
      w.plausible(`septic_${event}`, { props: payload });
    }
    if (typeof w.gtag === "function") {
      w.gtag("event", `septic_${event}`, payload);
    }
  } catch {
    // Analytics must never interrupt navigation or user actions.
  }
}

export interface SepticPainCard {
  id: string;
  label: string;
  title: string;
  detail: string;
}

export const septicPainCards: SepticPainCard[] = [
  {
    id: "on-a-job",
    label: "Field reality",
    title: "On a job, phone ringing",
    detail:
      "You're running hose or pulling a tank lid. You can't grab every ring — homeowners call the next truck.",
  },
  {
    id: "after-hours",
    label: "Nights & weekends",
    title: "After-hours voicemail",
    detail:
      "A family with sewage backing up at 2am won't leave a voicemail and wait until Monday morning.",
  },
  {
    id: "shared-leads",
    label: "Ad spend",
    title: "Shared Angi leads",
    detail:
      "When a lead goes to five pros at once, the first shop that answers calmly usually wins the job.",
  },
  {
    id: "office-overload",
    label: "Overhead",
    title: "Office overloaded",
    detail:
      "A full-time dispatcher runs about $50k/yr. Most 1–5 truck outfits juggle phones between jobs.",
  },
];

export interface SepticHowStep {
  number: string;
  title: string;
  detail: string;
}

export const septicHowSteps: SepticHowStep[] = [
  {
    number: "01",
    title: "Forward unanswered calls",
    detail: "Keep your current number. Only missed, busy, or after-hours calls roll over to Wyatt.",
  },
  {
    number: "02",
    title: "Wyatt answers as your assistant",
    detail: "Tuned to your ZIPs, pricing rules, and hours — same rules on phone and website chat.",
  },
  {
    number: "03",
    title: "Urgent transfer or booking",
    detail:
      "Backups get safety steps and live on-call transfer if enabled. Routine pump-outs book or request a window.",
  },
  {
    number: "04",
    title: "You get details and confirm",
    detail:
      "Clean alert lands on your phone with name, phone, address, problem, urgency, and requested time.",
  },
];

export const septicOwnerSample = {
  urgency: "URGENT BACKUP",
  alertLine:
    "URGENT BACKUP, Dana Whitlock, 817-555-0142, 123 Oak Rd Boerne TX, sewage in shower, today 9am requested",
  callerName: "Dana Whitlock",
  callerPhone: "817-555-0142",
  address: "123 Oak Rd, Boerne, TX",
  issue: "Sewage backing up in downstairs shower after heavy rain",
  requestedWindow: "Today, 9:00 AM",
  channel: "After-hours call · 2:14 AM",
  summaryPoints: [
    "Confirmed property is in service ZIP 78006",
    "Advised stopping water use and keeping people/pets away from drain",
    "Tried on-call transfer (no answer) — escalated immediately",
    "Captured tank note: riser lid behind back porch",
  ],
  bookingStatus: "Pending owner confirmation",
  bookingType: "Emergency Inspection / Pump-Out",
  bookingDate: "Today · 9:00 AM – 11:00 AM",
} as const;

export interface SepticDemoScenario {
  id: string;
  tag: string;
  title: string;
  prompt: string;
  whatToWatch: string;
}

export const septicDemoScenarios: SepticDemoScenario[] = [
  {
    id: "backup-night",
    tag: "Urgent",
    title: "Backup at night",
    prompt:
      'Say: "Hi, it\'s late and sewage is backing up into my hallway bathroom shower in Boerne."',
    whatToWatch: "Calm safety guidance, address capture, urgency flagging, and on-call escalation.",
  },
  {
    id: "pump-out-price",
    tag: "Routine",
    title: "Pump-out price",
    prompt: 'Say: "How much do you charge for a routine 1,000-gallon septic tank pump-out?"',
    whatToWatch: "Stays inside your approved pricing rules and offers to check availability.",
  },
  {
    id: "book-tomorrow",
    tag: "Booking",
    title: "Book tomorrow",
    prompt:
      'Say: "Can I get someone out tomorrow morning to pump our tank? We\'re at 420 Cedar Creek Rd."',
    whatToWatch: "Collects name, phone, address, ZIP, tank size, and preferred window.",
  },
];

export interface SepticCompareRow {
  feature: string;
  diy: string;
  human: string;
  incodet: string;
}

export const septicCompareRows: SepticCompareRow[] = [
  {
    feature: "Setup",
    diy: "You build it alone",
    human: "Email scripts back & forth",
    incodet: "Done for you",
  },
  {
    feature: "Septic tuning",
    diy: "Generic template",
    human: "General operators",
    incodet: "Built for backups, alarms & ZIPs",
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
    diy: "$49–$129/mo + your time",
    human: "$255–$740/mo",
    incodet: "$149/mo founding · $199 list",
  },
];

export const septicFaqs: FaqItem[] = [
  {
    question: "Does Wyatt sound robotic?",
    answer:
      "No — natural conversation, no 'press 1' menus. Test the live demo at septic.incodet.com and interrupt him mid-sentence.",
  },
  {
    question: "We already have an answering service. Why switch?",
    answer:
      "Human services usually run $255–$740/month and just take messages. Wyatt checks ZIPs, handles backup safety steps, and books or requests windows.",
  },
  {
    question: "Does it work with Jobber or Housecall Pro?",
    answer:
      "Wyatt books into standard calendars (like Google Calendar) or sends structured alerts your office drops straight into Jobber or Housecall Pro.",
  },
  {
    question: "Can urgent calls transfer to me live?",
    answer:
      "Yes. Turn on live transfer and Wyatt tries your on-call cell first on active backups or alarms, then sends an urgent alert if nobody picks up.",
  },
  {
    question: "How do recording and consent work?",
    answer:
      "Wyatt introduces himself as your automated assistant and plays a brief disclosure when recording is enabled, matched to your state rules.",
  },
  {
    question: "Can Wyatt answer in Spanish?",
    answer:
      "Yes — bilingual English/Spanish coverage can be enabled during onboarding based on your service area.",
  },
  {
    question: "Does Wyatt make cold outbound calls?",
    answer:
      "No. Only inbound overflow/after-hours calls, web chat, and callbacks requested with caller consent.",
  },
  {
    question: "Is there a contract?",
    answer:
      "No contract, cancel anytime. Start with a 14-day overflow pilot with a written usage cap before committing.",
  },
  {
    question: "Who owns our website and domain?",
    answer: "You own both your website and domain outright.",
  },
];

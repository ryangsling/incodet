import { faq } from "@/content/faq";

const homeFaqOverrides: Record<string, string> = {
  "What does each plan include?":
    "Website is a booking website you own, with one free month of AI Agent and optional $49/mo care. AI Agent adds 24/7 call answering, website chat, and 300 call minutes a month. Website + AI Agent bundles both with $0 setup and one free month of AI Agent. Scale covers custom multi-location builds and integrations.",
  "What does pay for what you use mean?":
    "You only pay for the features you choose. Website + AI Agent includes 300 AI call minutes a month, and extra minutes cost $0.35/min, billed only if you use them. Every feature is also available on its own.",
  "How long does it take?":
    "Website takes 1 to 2 weeks, Website + AI Agent 2 to 3 weeks and Scale 4 to 8 weeks.",
};

export const homeFaq = faq.map((f) => ({
  question: f.question,
  answer: homeFaqOverrides[f.question] ?? f.answer,
}));

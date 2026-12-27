import { createFileRoute } from "@tanstack/react-router";
import { SepticLandingPage } from "@/components/septic/SepticLandingPage";
import { SEPTIC_CONFIG, septicFaqs } from "@/config/septic";
import { site } from "@/config/site";
import { breadcrumbLd, faqLd, jsonLd, seoHead } from "@/lib/seo";

const title = "Septic Answering Service + Website | Incodet";
const description =
  "Wyatt is a 24/7 AI receptionist for independent US septic companies. Overflow and after-hours answering on your existing number, routine pump-out booking, urgent backup alerts, and custom websites.";

const septicServiceLd = () =>
  jsonLd({
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Wyatt — Septic Answering Service + Website",
    serviceType: "AI Phone Receptionist and Website for Septic Companies",
    description,
    url: `${site.siteUrl}/septic`,
    provider: { "@id": `${site.siteUrl}/#organization` },
    areaServed: { "@type": "Country", name: "United States" },
    offers: [
      {
        "@type": "Offer",
        name: "Wyatt Agent + Chatbot (Founding 10)",
        price: String(SEPTIC_CONFIG.agentFoundingMonthly),
        priceCurrency: "USD",
        description: `Locked ${SEPTIC_CONFIG.foundingLockMonths} months in exchange for review and short case study. ${SEPTIC_CONFIG.includedMinutes} minutes/month included, overage $${SEPTIC_CONFIG.overagePerMinute.toFixed(2)}/min.`,
      },
      {
        "@type": "Offer",
        name: "Wyatt Agent + Chatbot (List)",
        price: String(SEPTIC_CONFIG.agentListMonthly),
        priceCurrency: "USD",
        description: `${SEPTIC_CONFIG.includedMinutes} minutes/month included, overage $${SEPTIC_CONFIG.overagePerMinute.toFixed(2)}/min. No contract.`,
      },
      {
        "@type": "Offer",
        name: "Septic Service Website",
        price: String(SEPTIC_CONFIG.websiteStandard),
        priceCurrency: "USD",
        description: `Standard website ($${SEPTIC_CONFIG.websiteTemplate} launch template). Optional care plan $${SEPTIC_CONFIG.websiteCareMonthly}/month.`,
      },
    ],
  });

export const Route = createFileRoute("/septic")({
  staticData: { sitemap: true },
  head: () =>
    seoHead(title, description, "/septic", {
      scripts: [
        septicServiceLd(),
        faqLd(septicFaqs),
        breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Septic", path: "/septic" },
        ]),
      ],
    }),
  component: SepticLandingPage,
});

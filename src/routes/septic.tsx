import { createFileRoute } from "@tanstack/react-router";
import { SepticLandingPage } from "@/components/septic/SepticLandingPage";
import { SEPTIC_CONFIG, firstClients, septicFaqs, websiteTrial } from "@/config/septic";
import { site } from "@/config/site";
import { breadcrumbLd, faqLd, jsonLd, seoHead } from "@/lib/seo";

const title = "Septic Answering Service + Website | Incodet";
const description =
  "Wyatt is a 24/7 AI receptionist for independent US septic companies. Overflow and after-hours answering on your existing number, routine pump-out booking, urgent backup alerts, and custom websites.";

const septicServiceLd = () =>
  jsonLd({
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Wyatt Septic Answering Service + Website",
    serviceType: "AI Phone Receptionist and Website for Septic Companies",
    description,
    url: `${site.siteUrl}/septic`,
    provider: { "@id": `${site.siteUrl}/#organization` },
    areaServed: { "@type": "Country", name: "United States" },
    offers: [true, false].flatMap((introductory) => {
      const tier = introductory ? firstClients : "Regular";
      const website = introductory ? SEPTIC_CONFIG.websiteFounding : SEPTIC_CONFIG.websiteStandard;
      const agent = introductory
        ? SEPTIC_CONFIG.agentFoundingMonthly
        : SEPTIC_CONFIG.agentListMonthly;
      return [
        {
          "@type": "Offer",
          name: `Septic service website (${tier})`,
          price: String(website),
          priceCurrency: "USD",
          description: `One-time website purchase. ${websiteTrial} Continue for $${agent}/month if you choose. Optional care costs $${SEPTIC_CONFIG.websiteCareMonthly}/month.`,
        },
        {
          "@type": "Offer",
          name: `Wyatt Agent + Chatbot per month (${tier})`,
          price: String(agent),
          priceCurrency: "USD",
          description: `$${SEPTIC_CONFIG.setupExisting} one-time setup without a website purchase. Includes ${SEPTIC_CONFIG.includedMinutes} minutes/month with additional minutes at $${SEPTIC_CONFIG.overagePerMinute.toFixed(2)} each.`,
        },
      ];
    }),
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

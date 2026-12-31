import { createFileRoute } from "@tanstack/react-router";
import { HvacLandingPage } from "@/components/hvac/HvacLandingPage";
import { HVAC_CONFIG, hvacFaqs } from "@/config/hvac";
import { site } from "@/config/site";
import { breadcrumbLd, faqLd, jsonLd, seoHead } from "@/lib/seo";

const title = "HVAC Answering Service + Website | Incodet";
const description =
  "24/7 overflow and after-hours answering for US HVAC companies. Wyatt answers on your existing number, books jobs and alerts you to real emergencies.";

const hvacServiceLd = () =>
  jsonLd({
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Wyatt, HVAC Answering Service + Website",
    serviceType: "Phone Receptionist and Website for HVAC Companies",
    description,
    url: `${site.siteUrl}/hvac`,
    provider: { "@id": `${site.siteUrl}/#organization` },
    areaServed: { "@type": "Country", name: "United States" },
    offers: [
      {
        "@type": "Offer",
        name: "HVAC Website (First 3 clients)",
        price: String(HVAC_CONFIG.websiteFirst3),
        priceCurrency: "USD",
        description: `Regular $${HVAC_CONFIG.websiteRegular}. One free month of Wyatt with setup included. Optional website care $${HVAC_CONFIG.websiteCareMonthly}/mo.`,
      },
      {
        "@type": "Offer",
        name: "Wyatt Agent (First 3 clients)",
        price: String(HVAC_CONFIG.agentFirst3Monthly),
        priceCurrency: "USD",
        description: `Regular $${HVAC_CONFIG.agentRegularMonthly}/mo. ${HVAC_CONFIG.includedMinutes} call minutes per month, overage $${HVAC_CONFIG.overagePerMinute.toFixed(2)}/min.`,
      },
    ],
  });

export const Route = createFileRoute("/hvac")({
  staticData: { sitemap: true },
  head: () =>
    seoHead(title, description, "/hvac", {
      scripts: [
        hvacServiceLd(),
        faqLd(hvacFaqs),
        breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "HVAC", path: "/hvac" },
        ]),
      ],
    }),
  component: HvacLandingPage,
});

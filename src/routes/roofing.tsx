import { createFileRoute } from "@tanstack/react-router";
import { RoofingLandingPage } from "@/components/roofing/RoofingLandingPage";
import { ROOFING_CONFIG, roofingFaqs } from "@/config/roofing";
import { site } from "@/config/site";
import { breadcrumbLd, faqLd, jsonLd, seoHead } from "@/lib/seo";

const title = "Roofing Answering Service + Website | Incodet";
const description =
  "24/7 overflow and after-hours answering for US roofing contractors. Wyatt answers storm-day calls on your existing number and books inspections.";

const roofingServiceLd = () =>
  jsonLd({
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Wyatt, Roofing Answering Service + Website",
    serviceType: "Phone Receptionist and Website for Roofing Contractors",
    description,
    url: `${site.siteUrl}/roofing`,
    provider: { "@id": `${site.siteUrl}/#organization` },
    areaServed: { "@type": "Country", name: "United States" },
    offers: [
      {
        "@type": "Offer",
        name: "Roofing Website (First 3 clients)",
        price: String(ROOFING_CONFIG.websiteFirst3),
        priceCurrency: "USD",
        description: `Regular $${ROOFING_CONFIG.websiteRegular}. One free month of Wyatt with setup included. Optional website care $${ROOFING_CONFIG.websiteCareMonthly}/mo.`,
      },
      {
        "@type": "Offer",
        name: "Wyatt Agent (First 3 clients)",
        price: String(ROOFING_CONFIG.agentFirst3Monthly),
        priceCurrency: "USD",
        description: `Regular $${ROOFING_CONFIG.agentRegularMonthly}/mo. ${ROOFING_CONFIG.includedMinutes} call minutes per month, overage $${ROOFING_CONFIG.overagePerMinute.toFixed(2)}/min.`,
      },
    ],
  });

export const Route = createFileRoute("/roofing")({
  staticData: { sitemap: true },
  head: () =>
    seoHead(title, description, "/roofing", {
      scripts: [
        roofingServiceLd(),
        faqLd(roofingFaqs),
        breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Roofing", path: "/roofing" },
        ]),
      ],
    }),
  component: RoofingLandingPage,
});

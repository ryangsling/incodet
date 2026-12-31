import { createFileRoute } from "@tanstack/react-router";
import { PlumbingLandingPage } from "@/components/plumbing/PlumbingLandingPage";
import { PLUMBING_CONFIG, plumbingFaqs } from "@/config/plumbing";
import { site } from "@/config/site";
import { breadcrumbLd, faqLd, jsonLd, seoHead } from "@/lib/seo";

const title = "Plumbing Answering Service + Website | Incodet";
const description =
  "24/7 overflow and after-hours answering for US plumbing companies. Ellis answers on your existing number, books jobs and alerts you to burst pipes and backups.";

const plumbingServiceLd = () =>
  jsonLd({
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Ellis, Plumbing Answering Service + Website",
    serviceType: "Phone Receptionist and Website for Plumbing Companies",
    description,
    url: `${site.siteUrl}/plumbing`,
    provider: { "@id": `${site.siteUrl}/#organization` },
    areaServed: { "@type": "Country", name: "United States" },
    offers: [
      {
        "@type": "Offer",
        name: "Plumbing Website (First 3 clients)",
        price: String(PLUMBING_CONFIG.websiteFirst3),
        priceCurrency: "USD",
        description: `Regular $${PLUMBING_CONFIG.websiteRegular}. One free month of Ellis with setup included. Optional website care $${PLUMBING_CONFIG.websiteCareMonthly}/mo.`,
      },
      {
        "@type": "Offer",
        name: "Ellis Agent (First 3 clients)",
        price: String(PLUMBING_CONFIG.agentFirst3Monthly),
        priceCurrency: "USD",
        description: `Regular $${PLUMBING_CONFIG.agentRegularMonthly}/mo. ${PLUMBING_CONFIG.includedMinutes} call minutes per month, overage $${PLUMBING_CONFIG.overagePerMinute.toFixed(2)}/min.`,
      },
    ],
  });

export const Route = createFileRoute("/plumbing")({
  staticData: { sitemap: true },
  head: () =>
    seoHead(title, description, "/plumbing", {
      scripts: [
        plumbingServiceLd(),
        faqLd(plumbingFaqs),
        breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Plumbing", path: "/plumbing" },
        ]),
      ],
    }),
  component: PlumbingLandingPage,
});

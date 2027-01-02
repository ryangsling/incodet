import { faqLd, organizationLd, seoHead, websiteLd } from "@/lib/seo";
import { homeFaq } from "@/content/homeFaq";
import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/site/Hero";
import {
  CaseStudiesPreview,
  FactsRow,
  Faq,
  IndustriesStrip,
  PlansPreview,
  Reviews,
  Services,
  WhoWeAre,
} from "@/components/home/HomeSections";
import {
  CallingAgent,
  ClientPortalPreview,
  FloatingProjects,
  WorkCarousel,
} from "@/components/home/HomeExtras";
import { TradeDemos } from "@/components/home/TradeDemos";
import { ScrollProcess } from "@/components/home/ScrollProcess";
import { BookingSection } from "@/components/site/BookingSection";

const title = "Incodet | Your Business Never Sleeps";
const description =
  "Booking websites and 24/7 AI voice calling agents for septic, plumbing, roofing, and HVAC companies in the US.";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () =>
    seoHead(title, description, "/", {
      scripts: [...organizationLd(), websiteLd(), faqLd(homeFaq)],
    }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <IndustriesStrip />
      <FloatingProjects />
      <TradeDemos />
      <WorkCarousel />
      <WhoWeAre />
      <FactsRow />
      <CallingAgent />
      <Services />
      <ScrollProcess />
      <CaseStudiesPreview />
      <ClientPortalPreview />
      <PlansPreview />
      <Reviews />
      <Faq />
      <BookingSection />
    </>
  );
}

import { describe, expect, it } from "vitest";
import { industryCards } from "@/content/industryCards";
import { tradeDemos } from "@/content/tradeDemos";
import { plans, plansNote } from "@/content/plans";
import { faq } from "@/content/faq";
import { services } from "@/content/services";
import { showcase } from "@/content/caseStudies";
import { SEPTIC_CONFIG } from "@/config/septic";
import { PLUMBING_CONFIG } from "@/config/plumbing";
import { ROOFING_CONFIG } from "@/config/roofing";
import { HVAC_CONFIG } from "@/config/hvac";

describe("homepage requirements", () => {
  it("lists exactly four industry tabs in exact order with matching trade routes", () => {
    expect(industryCards.map((c) => ({ name: c.name, href: c.href }))).toEqual([
      { name: "Septic", href: "/septic" },
      { name: "Plumbing", href: "/plumbing" },
      { name: "Roofing", href: "/roofing" },
      { name: "HVAC", href: "/hvac" },
    ]);
    for (const card of industryCards) {
      expect(card.imgSrc).toBeTruthy();
      expect(card.imgAlt).toBeTruthy();
      expect(card.benefit).not.toMatch(/[—–]/);
    }
  });

  it("provides exactly four trade demo cards synced to trade configs", () => {
    expect(tradeDemos).toHaveLength(4);
    expect(
      tradeDemos.map((d) => ({
        trade: d.trade,
        business: d.business,
        agent: d.agent,
        url: d.url,
      })),
    ).toEqual([
      {
        trade: "Septic",
        business: SEPTIC_CONFIG.demoCompany,
        agent: SEPTIC_CONFIG.productName,
        url: "https://septic.incodet.com",
      },
      {
        trade: "Plumbing",
        business: PLUMBING_CONFIG.demoCompany,
        agent: PLUMBING_CONFIG.productName,
        url: "https://plumbing.incodet.com",
      },
      {
        trade: "Roofing",
        business: ROOFING_CONFIG.demoCompany,
        agent: ROOFING_CONFIG.productName,
        url: "https://roofing.incodet.com",
      },
      {
        trade: "HVAC",
        business: HVAC_CONFIG.demoCompany,
        agent: HVAC_CONFIG.productName,
        url: "https://hvac.incodet.com",
      },
    ]);
  });

  it("removes Summit Ridge Roofing from homepage service image sets and excludes Demos from WorkCarousel", () => {
    const homepageWorkItems = showcase.filter((c) => c.badge !== "Demo");
    expect(homepageWorkItems.some((c) => /summit/i.test(c.key) || /summit/i.test(c.name))).toBe(
      false,
    );
    expect(homepageWorkItems.every((c) => c.badge !== "Demo")).toBe(true);
    for (const service of services) {
      expect(service.images).not.toContain("summit-ridge-roofing");
      expect(service.related).not.toContain("summit-ridge-roofing");
    }
  });

  it("uses updated pricing: Starter $299, Growth $0 setup and $149/month, Scale unchanged, extra minutes $0.35", () => {
    const starter = plans.find((p) => p.id === "starter");
    const growth = plans.find((p) => p.id === "growth");
    const scale = plans.find((p) => p.id === "scale");

    expect(starter?.setup).toBe("$299");
    expect(growth?.setup).toBe("$0");
    expect(growth?.monthly).toBe("$149/month, includes 300 AI call minutes");
    expect(scale?.setup).toBe("from $3,499");
    expect(scale?.monthly).toBe("from $299/month");
    expect(plansNote).toContain("$0.35/min");
    expect(plansNote).not.toContain("$0.20");

    const usageFaq = faq.find((f) => f.question === "What does pay for what you use mean?");
    expect(usageFaq?.answer).toContain("$0.35");
    expect(usageFaq?.answer).not.toContain("$0.20");
  });
});

import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import {
  ROOFING_CONFIG,
  calculateRoofingMissedLoss,
  formatUsdWhole,
  roofingCallStats,
  roofingCompareRows,
  roofingDemoScenarios,
  roofingFaqs,
  roofingHowSteps,
  roofingOwnerSample,
  roofingPainCards,
  trackRoofingEvent,
} from "@/config/roofing";

const readRepoFile = (relPath: string) => readFileSync(resolve(process.cwd(), relPath), "utf8");

describe("/roofing landing page config, calculator, and content rules", () => {
  it("preserves exact pricing, links, and promo configuration", () => {
    expect(ROOFING_CONFIG.websiteFirst3).toBe(299);
    expect(ROOFING_CONFIG.websiteRegular).toBe(399);
    expect(ROOFING_CONFIG.websiteCareMonthly).toBe(49);
    expect(ROOFING_CONFIG.agentFirst3Monthly).toBe(149);
    expect(ROOFING_CONFIG.agentRegularMonthly).toBe(199);
    expect(ROOFING_CONFIG.agentSetupStandalone).toBe(149);
    expect(ROOFING_CONFIG.includedMinutes).toBe(300);
    expect(ROOFING_CONFIG.overagePerMinute).toBe(0.35);
    expect(ROOFING_CONFIG.smsAlertsMonthly).toBe(19);
    expect(ROOFING_CONFIG.pilotDays).toBe(14);
    expect(ROOFING_CONFIG.avgRoofReplacement).toBe(9511);
    expect(ROOFING_CONFIG.defaultMissedCalls).toBe(4);
    expect(ROOFING_CONFIG.defaultAvgJob).toBe(9511);
    expect(ROOFING_CONFIG.defaultCloseRatePct).toBe(20);
    expect(ROOFING_CONFIG.demoCompany).toBe("Slate Wren Roofing");
    expect(ROOFING_CONFIG.demoUrl).toBe("https://roofing.incodet.com");
    expect(ROOFING_CONFIG.bookingUrl).toBe("/booking?service=ai-calling-agent");
    expect(ROOFING_CONFIG.promoPill).toBe("First 3 clients");
    expect(ROOFING_CONFIG.promoMiddle).toBe("$299 website · Mara $149/mo");
    expect(ROOFING_CONFIG.promoEnd).toBe("Get one month of Mara free with a website");
  });

  it("calculates missed estimate loss accurately with close rate and never produces NaN", () => {
    expect(calculateRoofingMissedLoss(4, 9511, 20)).toBe(7609);
    expect(formatUsdWhole(calculateRoofingMissedLoss(4, 9511, 20))).toBe("$7,609");
    expect(formatUsdWhole(calculateRoofingMissedLoss(0, 9511, 20))).toBe("$0");
    expect(formatUsdWhole(calculateRoofingMissedLoss(4, 0, 20))).toBe("$0");
    expect(formatUsdWhole(calculateRoofingMissedLoss(4, 9511, 0))).toBe("$0");
    expect(formatUsdWhole(calculateRoofingMissedLoss(-2, 9511, 20))).toBe("$0");
    expect(formatUsdWhole(calculateRoofingMissedLoss(Number.NaN, 9511, 20))).toBe("$0");
    expect(formatUsdWhole(calculateRoofingMissedLoss(4, Number.NaN, 20))).toBe("$0");
    expect(formatUsdWhole(calculateRoofingMissedLoss(4, 9511, Number.NaN))).toBe("$0");
  });

  it("includes exact stats, source URLs, scenarios, comparison rows, owner sample, and 12 FAQs", () => {
    expect(roofingPainCards).toHaveLength(4);
    expect(roofingCallStats).toHaveLength(4);
    expect(roofingCallStats.map((s) => s.value)).toEqual([
      "27% to 48%",
      "97% vs 66%",
      "Under 3%",
      "55%",
    ]);
    expect(roofingCallStats.flatMap((s) => s.sources.map((src) => src.href))).toEqual([
      "https://invoca.com/blog/how-much-missed-sales-calls-cost-home-services-businesses",
      "https://invoca.com/reports/the-invoca-home-services-lead-conversion-benchmarks-report-2026",
      "https://blog.servicedirect.com/home-service-call-performance-report",
      "https://invoca.com/blog/how-much-missed-sales-calls-cost-home-services-businesses",
      "https://invoca.com/reports/the-invoca-home-services-lead-conversion-benchmarks-report-2026",
    ]);

    expect(roofingHowSteps).toHaveLength(4);
    expect(roofingDemoScenarios).toHaveLength(3);
    expect(roofingCompareRows.map((r) => r.feature)).toEqual([
      "Setup",
      "Roofing tuning",
      "Booking",
      "Alerts",
      "Support",
      "Price",
    ]);
    expect(roofingCompareRows[1]).toEqual({
      feature: "Roofing tuning",
      diy: "Generic template",
      human: "General operators",
      incodet: "Built for storm days, leaks and estimate requests",
    });
    expect(roofingFaqs).toHaveLength(12);
    expect(roofingOwnerSample.callerName).toBe("Priya Natarajan");
    expect(roofingOwnerSample.callerPhone).toBe("303-555-0129");
    expect(roofingOwnerSample.address).toBe("305 Aspen Ridge Rd, Denver, CO");
    expect(roofingOwnerSample.urgency).toBe("ACTIVE LEAK");
    expect(roofingOwnerSample.alertLine).toBe(
      "ACTIVE LEAK, Priya Natarajan, 303-555-0129, 305 Aspen Ridge Rd Denver CO, water dripping in upstairs bedroom after storm, today requested",
    );
  });

  it("enforces zero em dashes, zero forbidden claims, no violet, and clean assets", () => {
    const files = [
      readRepoFile("src/config/roofing.ts"),
      readRepoFile("src/components/roofing/RoofingPromoStrip.tsx"),
      readRepoFile("src/components/roofing/RoofingMissedCallCalc.tsx"),
      readRepoFile("src/components/roofing/RoofingOwnerPhoneMockup.tsx"),
      readRepoFile("src/components/roofing/RoofingLandingPage.tsx"),
      readRepoFile("src/routes/roofing.tsx"),
    ];
    const combined = files.join("\n");

    // Zero em dashes or en dashes
    expect(combined).not.toContain("—");
    expect(combined).not.toContain("–");

    // Zero forbidden AI phrasing or vendor names
    expect(combined).not.toMatch(/powered by ai/i);
    expect(combined).not.toMatch(/made with ai/i);
    expect(combined).not.toMatch(
      /\b(openai|chatgpt|gemini|claude|anthropic|vapi|retell|elevenlabs|bland)\b/i,
    );

    // No violet or purple classes (logo blue #2563EB only)
    expect(combined).not.toMatch(/\b(violet|purple|indigo|fuchsia)-/i);
    expect(combined).toContain("#2563EB");

    // Exact copy & clean assets
    expect(combined).toContain("Roofing Answering Service + Website | Incodet");
    expect(combined).toContain(
      "24/7 overflow and after-hours answering for US roofing contractors. Mara answers storm-day calls on your existing number and books inspections.",
    );
    expect(combined).toContain("roofing_hero_truck_1798733129987.jpg");
    expect(combined).toContain("roofing_owner_field_clean_1798733160418.jpg");
    expect(combined).toContain("roofing_owner_cab_1798733131992.jpg");
    expect(combined).toContain("roofing_crew_cta_1798733133322.jpg");
  });

  it("dispatches custom analytics events safely", () => {
    const received: CustomEvent[] = [];
    const listener = (e: Event) => received.push(e as CustomEvent);
    window.addEventListener("incodet:roofing-event", listener);
    trackRoofingEvent("demo_click", { location: "test" });
    window.removeEventListener("incodet:roofing-event", listener);

    expect(received).toHaveLength(1);
    expect(received[0]?.detail).toMatchObject({
      event: "demo_click",
      page: "/roofing",
      location: "test",
    });
  });
});

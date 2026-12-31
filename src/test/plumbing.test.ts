import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import {
  PLUMBING_CONFIG,
  calculateMissedCallLoss,
  formatUsdWhole,
  plumbingCallStats,
  plumbingCompareRows,
  plumbingDemoScenarios,
  plumbingFaqs,
  plumbingHowSteps,
  plumbingOwnerSample,
  plumbingPainCards,
  trackPlumbingEvent,
} from "@/config/plumbing";

const readRepoFile = (relPath: string) => readFileSync(resolve(process.cwd(), relPath), "utf8");

describe("/plumbing landing page config, calculator, and content rules", () => {
  it("preserves exact pricing, links, and promo configuration", () => {
    expect(PLUMBING_CONFIG.websiteFirst3).toBe(299);
    expect(PLUMBING_CONFIG.websiteRegular).toBe(399);
    expect(PLUMBING_CONFIG.websiteCareMonthly).toBe(49);
    expect(PLUMBING_CONFIG.agentFirst3Monthly).toBe(149);
    expect(PLUMBING_CONFIG.agentRegularMonthly).toBe(199);
    expect(PLUMBING_CONFIG.agentSetupStandalone).toBe(149);
    expect(PLUMBING_CONFIG.includedMinutes).toBe(300);
    expect(PLUMBING_CONFIG.overagePerMinute).toBe(0.35);
    expect(PLUMBING_CONFIG.smsAlertsMonthly).toBe(19);
    expect(PLUMBING_CONFIG.pilotDays).toBe(14);
    expect(PLUMBING_CONFIG.avgCallLow).toBe(300);
    expect(PLUMBING_CONFIG.avgCallHigh).toBe(500);
    expect(PLUMBING_CONFIG.defaultMissedCalls).toBe(3);
    expect(PLUMBING_CONFIG.defaultAvgJob).toBe(400);
    expect(PLUMBING_CONFIG.demoCompany).toBe("Bluestem Ridge Plumbing");
    expect(PLUMBING_CONFIG.demoUrl).toBe("https://plumbing.incodet.com");
    expect(PLUMBING_CONFIG.bookingUrl).toBe("/booking?service=ai-calling-agent");
    expect(PLUMBING_CONFIG.promoPill).toBe("First 3 clients");
    expect(PLUMBING_CONFIG.promoMiddle).toBe("$299 website · Wyatt $149/mo");
    expect(PLUMBING_CONFIG.promoEnd).toBe("Get one month of Wyatt free with a website");
  });

  it("calculates missed call loss accurately and never produces NaN", () => {
    expect(calculateMissedCallLoss(3, 400)).toBe(5196);
    expect(formatUsdWhole(calculateMissedCallLoss(3, 400))).toBe("$5,196");
    expect(formatUsdWhole(calculateMissedCallLoss(0, 400))).toBe("$0");
    expect(formatUsdWhole(calculateMissedCallLoss(3, 0))).toBe("$0");
    expect(formatUsdWhole(calculateMissedCallLoss(-5, 400))).toBe("$0");
    expect(formatUsdWhole(calculateMissedCallLoss(Number.NaN, 400))).toBe("$0");
    expect(formatUsdWhole(calculateMissedCallLoss(3, Number.NaN))).toBe("$0");
    expect(formatUsdWhole(calculateMissedCallLoss(Number.POSITIVE_INFINITY, 400))).toBe("$0");
  });

  it("includes exact stats, source URLs, scenarios, comparison rows, owner sample, and FAQs", () => {
    expect(plumbingPainCards).toHaveLength(4);
    expect(plumbingCallStats).toHaveLength(4);
    expect(plumbingCallStats.map((s) => s.value)).toEqual([
      "27% to 48%",
      "97% vs 66%",
      "Under 3%",
      "26% to 9%",
    ]);
    expect(plumbingCallStats.flatMap((s) => s.sources.map((src) => src.href))).toEqual([
      "https://invoca.com/blog/how-much-missed-sales-calls-cost-home-services-businesses",
      "https://invoca.com/reports/the-invoca-home-services-lead-conversion-benchmarks-report-2026",
      "https://blog.servicedirect.com/home-service-call-performance-report",
      "https://invoca.com/blog/how-much-missed-sales-calls-cost-home-services-businesses",
      "https://www.servicetitan.com/blog/data-call-booking-rates",
    ]);

    expect(plumbingHowSteps).toHaveLength(4);
    expect(plumbingDemoScenarios).toHaveLength(3);
    expect(plumbingCompareRows.map((r) => r.feature)).toEqual([
      "Setup",
      "Plumbing tuning",
      "Booking",
      "Alerts",
      "Support",
      "Price",
    ]);
    expect(plumbingCompareRows[1]).toEqual({
      feature: "Plumbing tuning",
      diy: "Generic template",
      human: "General operators",
      incodet: "Built for leaks, backups and after-hours calls",
    });
    expect(plumbingFaqs).toHaveLength(10);
    expect(plumbingOwnerSample.callerName).toBe("Jordan Ellis");
    expect(plumbingOwnerSample.callerPhone).toBe("830-555-0163");
    expect(plumbingOwnerSample.address).toBe("17 Mesquite Ln, Boerne, TX");
    expect(plumbingOwnerSample.urgency).toBe("BURST PIPE");
    expect(plumbingOwnerSample.alertLine).toBe(
      "BURST PIPE, Jordan Ellis, 830-555-0163, 17 Mesquite Ln Boerne TX, water through kitchen ceiling, first slot requested",
    );
  });

  it("enforces zero em dashes, zero forbidden claims, no violet, and clean assets", () => {
    const files = [
      readRepoFile("src/config/plumbing.ts"),
      readRepoFile("src/components/plumbing/PlumbingPromoStrip.tsx"),
      readRepoFile("src/components/plumbing/PlumbingMissedCallCalc.tsx"),
      readRepoFile("src/components/plumbing/PlumbingOwnerPhoneMockup.tsx"),
      readRepoFile("src/components/plumbing/PlumbingLandingPage.tsx"),
      readRepoFile("src/routes/plumbing.tsx"),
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
    expect(combined).toContain("Plumbing Answering Service + Website | Incodet");
    expect(combined).toContain(
      "24/7 overflow and after-hours answering for US plumbing companies. Wyatt answers on your existing number, books jobs and alerts you to burst pipes and backups.",
    );
    expect(combined).toContain("plumbing_hero_van_1798732854828.jpg");
    expect(combined).toContain("plumbing_owner_field_clean_1798732874496.jpg");
    expect(combined).toContain("plumbing_owner_cab_1798732855689.jpg");
    expect(combined).toContain("plumbing_crew_cta_1798732855939.jpg");
  });

  it("dispatches custom analytics events safely", () => {
    const received: CustomEvent[] = [];
    const listener = (e: Event) => received.push(e as CustomEvent);
    window.addEventListener("incodet:plumbing-event", listener);
    trackPlumbingEvent("demo_click", { location: "test" });
    window.removeEventListener("incodet:plumbing-event", listener);

    expect(received).toHaveLength(1);
    expect(received[0]?.detail).toMatchObject({
      event: "demo_click",
      page: "/plumbing",
      location: "test",
    });
  });
});

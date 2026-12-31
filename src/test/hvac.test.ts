import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import {
  HVAC_CONFIG,
  calculateMissedCallLoss,
  formatUsdWhole,
  hvacCallStats,
  hvacCompareRows,
  hvacDemoScenarios,
  hvacFaqs,
  hvacHowSteps,
  hvacOwnerSample,
  hvacPainCards,
  trackHvacEvent,
} from "@/config/hvac";

const readRepoFile = (relPath: string) => readFileSync(resolve(process.cwd(), relPath), "utf8");

describe("/hvac landing page config, calculator, and content rules", () => {
  it("preserves exact pricing, links, and promo configuration", () => {
    expect(HVAC_CONFIG.websiteFirst3).toBe(299);
    expect(HVAC_CONFIG.websiteRegular).toBe(399);
    expect(HVAC_CONFIG.websiteCareMonthly).toBe(49);
    expect(HVAC_CONFIG.agentFirst3Monthly).toBe(149);
    expect(HVAC_CONFIG.agentRegularMonthly).toBe(199);
    expect(HVAC_CONFIG.agentSetupStandalone).toBe(149);
    expect(HVAC_CONFIG.includedMinutes).toBe(300);
    expect(HVAC_CONFIG.overagePerMinute).toBe(0.35);
    expect(HVAC_CONFIG.smsAlertsMonthly).toBe(19);
    expect(HVAC_CONFIG.pilotDays).toBe(14);
    expect(HVAC_CONFIG.avgRepair).toBe(350);
    expect(HVAC_CONFIG.avgFurnaceReplacement).toBe(4500);
    expect(HVAC_CONFIG.demoCompany).toBe("Prairie Kestrel Heating & Air");
    expect(HVAC_CONFIG.demoUrl).toBe("https://hvac.incodet.com");
    expect(HVAC_CONFIG.bookingUrl).toBe("/booking?service=ai-calling-agent");
    expect(HVAC_CONFIG.promoPill).toBe("First 3 clients");
    expect(HVAC_CONFIG.promoMiddle).toBe("$299 website · Nora $149/mo");
    expect(HVAC_CONFIG.promoEnd).toBe("Get one month of Nora free with a website");
  });

  it("calculates missed call loss accurately and never produces NaN", () => {
    expect(calculateMissedCallLoss(3, 350)).toBe(4547);
    expect(formatUsdWhole(calculateMissedCallLoss(3, 350))).toBe("$4,547");
    expect(formatUsdWhole(calculateMissedCallLoss(0, 350))).toBe("$0");
    expect(formatUsdWhole(calculateMissedCallLoss(3, 0))).toBe("$0");
    expect(formatUsdWhole(calculateMissedCallLoss(-5, 350))).toBe("$0");
    expect(formatUsdWhole(calculateMissedCallLoss(Number.NaN, 350))).toBe("$0");
    expect(formatUsdWhole(calculateMissedCallLoss(3, Number.NaN))).toBe("$0");
    expect(formatUsdWhole(calculateMissedCallLoss(Number.POSITIVE_INFINITY, 350))).toBe("$0");
  });

  it("includes exact stats, source URLs, scenarios, comparison rows, owner sample, and FAQs", () => {
    expect(hvacPainCards).toHaveLength(4);
    expect(hvacCallStats).toHaveLength(4);
    expect(hvacCallStats.map((s) => s.value)).toEqual([
      "27% to 48%",
      "97% vs 66%",
      "Under 3%",
      "9.8% to 14.1%",
    ]);
    expect(hvacCallStats.flatMap((s) => s.sources.map((src) => src.href))).toEqual([
      "https://invoca.com/blog/how-much-missed-sales-calls-cost-home-services-businesses",
      "https://invoca.com/reports/the-invoca-home-services-lead-conversion-benchmarks-report-2026",
      "https://blog.servicedirect.com/home-service-call-performance-report",
      "https://invoca.com/blog/how-much-missed-sales-calls-cost-home-services-businesses",
      "https://www.servicetitan.com/toolbox/state-of-the-trades/trends/hvac-summer-after-hours-call-spike",
    ]);

    expect(hvacHowSteps).toHaveLength(4);
    expect(hvacDemoScenarios).toHaveLength(3);
    expect(hvacCompareRows.map((r) => r.feature)).toEqual([
      "Setup",
      "HVAC tuning",
      "Booking",
      "Alerts",
      "Support",
      "Price",
    ]);
    expect(hvacFaqs).toHaveLength(10);
    expect(hvacOwnerSample.callerName).toBe("Marcus Reyes");
    expect(hvacOwnerSample.callerPhone).toBe("316-555-0187");
    expect(hvacOwnerSample.address).toBe("48 Cottonwood Dr, Wichita, KS");
    expect(hvacOwnerSample.urgency).toBe("NO HEAT");
  });

  it("enforces zero em dashes, zero forbidden claims, no violet, and clean assets", () => {
    const files = [
      readRepoFile("src/config/hvac.ts"),
      readRepoFile("src/components/hvac/HvacPromoStrip.tsx"),
      readRepoFile("src/components/hvac/HvacMissedCallCalc.tsx"),
      readRepoFile("src/components/hvac/HvacOwnerPhoneMockup.tsx"),
      readRepoFile("src/components/hvac/HvacLandingPage.tsx"),
      readRepoFile("src/routes/hvac.tsx"),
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
    expect(combined).toContain("HVAC Answering Service + Website | Incodet");
    expect(combined).toContain(
      "24/7 overflow and after-hours answering for US HVAC companies. Nora answers on your existing number, books jobs and alerts you to real emergencies.",
    );
    expect(combined).toContain("hvac_hero_van_clean_1798732402177.jpg");
    expect(combined).toContain("hvac_owner_field_clean_1798732402276.jpg");
    expect(combined).toContain("hvac_owner_cab_1798732385263.jpg");
    expect(combined).toContain("hvac_crew_cta_1798732385283.jpg");
  });

  it("dispatches custom analytics events safely", () => {
    const received: CustomEvent[] = [];
    const listener = (e: Event) => received.push(e as CustomEvent);
    window.addEventListener("incodet:hvac-event", listener);
    trackHvacEvent("demo_click", { location: "test" });
    window.removeEventListener("incodet:hvac-event", listener);

    expect(received).toHaveLength(1);
    expect(received[0]?.detail).toMatchObject({
      event: "demo_click",
      page: "/hvac",
      location: "test",
    });
  });
});

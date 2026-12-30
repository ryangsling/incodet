import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import {
  SEPTIC_CONFIG,
  septicCompareRows,
  septicDemoScenarios,
  septicFaqs,
  septicHowSteps,
  septicOwnerSample,
  septicPainCards,
  trackSepticEvent,
} from "@/config/septic";
import { plans } from "@/content/plans";

const readRepoFile = (relPath: string) => readFileSync(resolve(process.cwd(), relPath), "utf8");

describe("/septic landing page pricing and content rules", () => {
  it("shows both rates, waived website setup and the full trial", () => {
    expect(SEPTIC_CONFIG).toMatchObject({
      foundingSpotsTotal: 3,
      websiteFounding: 299,
      websiteStandard: 399,
      agentFoundingMonthly: 149,
      agentListMonthly: 199,
      setupExisting: 149,
      setupWithWebsite: 0,
      includedMinutes: 300,
      overagePerMinute: 0.35,
      websiteCareMonthly: 49,
      smsAlertsMonthly: 19,
      avgPumpOutJob: 423,
      demoUrl: "https://septic.incodet.com",
    });
    const trial = septicFaqs.find(({ question }) => question.includes("free month"));
    expect(trial?.answer).toContain("one month free");
    expect(trial?.answer).toContain("$149");
    expect(trial?.answer).toContain("$199");
    expect(septicCompareRows.find((row) => row.feature === "Price")?.incodet).toBe(
      "$149/mo for the first 3 clients, then $199/mo for new clients",
    );
  });

  it("includes all required sections, owner sample, demo scenarios, comparison rows, and FAQs", () => {
    expect(septicPainCards).toHaveLength(4);
    expect(septicHowSteps).toHaveLength(4);
    expect(septicDemoScenarios).toHaveLength(3);
    expect(septicCompareRows.map((r) => r.feature)).toEqual([
      "Setup",
      "Septic tuning",
      "Booking",
      "Alerts",
      "Support",
      "Price",
    ]);
    expect(septicFaqs).toHaveLength(10);
    expect(septicOwnerSample.alertLine).toBe(
      "URGENT BACKUP, Dana Whitlock, 817-555-0142, 123 Oak Rd Boerne TX, sewage in shower, today 9am requested",
    );
  });

  it("excludes banned claims and fake pricing across /septic files", () => {
    const combined = [
      readRepoFile("src/config/septic.ts"),
      readRepoFile("src/components/septic/OfferUrgencyBar.tsx"),
      readRepoFile("src/components/septic/OwnerPhoneMockup.tsx"),
      readRepoFile("src/components/septic/SepticLandingPage.tsx"),
      readRepoFile("src/routes/septic.tsx"),
    ].join("\n");

    expect(combined).not.toMatch(/zero missed calls/i);
    expect(combined).not.toMatch(/near zero missed calls/i);
    expect(combined).not.toMatch(/10 missed calls/i);
    expect(combined).not.toMatch(/\$5,000/);
    expect(combined).not.toMatch(/\$299\s*\+\s*\$49/);
    expect(combined).not.toMatch(/guaranteed jobs/i);
    expect(combined).not.toMatch(/Camberwarra/i);
    expect(combined).not.toContain("--d --h");
    expect(combined).toContain("One saved pump-out a month pays for the agent twice.");
    expect(combined).toContain("Backing up at 2am?");
    expect(combined).not.toMatch(/Offer ended|spots left|\$598|\$499/);
    expect(combined).toContain("First month free");
    expect(combined).toContain("septic_hero_bright_right");
    expect(combined).toContain("septic_owner_phone_clean");
    expect(combined).toContain("Optional website care");
  });

  it("dispatches custom analytics events safely", () => {
    const received: CustomEvent[] = [];
    const listener = (e: Event) => received.push(e as CustomEvent);
    window.addEventListener("incodet:septic-event", listener);
    trackSepticEvent("demo_click", { location: "test" });
    window.removeEventListener("incodet:septic-event", listener);

    expect(received).toHaveLength(1);
    expect(received[0]?.detail).toMatchObject({
      event: "demo_click",
      page: "/septic",
      location: "test",
    });
  });

  it("leaves existing main pricing plans untouched", () => {
    expect(plans.map((p) => ({ id: p.id, setup: p.setup }))).toEqual([
      { id: "starter", setup: "from $499" },
      { id: "growth", setup: "from $999" },
      { id: "scale", setup: "from $3,499" },
    ]);
  });
});

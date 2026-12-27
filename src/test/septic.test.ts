import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import {
  SEPTIC_CONFIG,
  getOfferCountdown,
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

describe("/septic landing page config, countdown, and content rules", () => {
  it("preserves exact pricing, bundle, and New Year Founding Offer settings", () => {
    expect(SEPTIC_CONFIG.agentListMonthly).toBe(199);
    expect(SEPTIC_CONFIG.agentFoundingMonthly).toBe(149);
    expect(SEPTIC_CONFIG.foundingSpotsTotal).toBe(10);
    expect(SEPTIC_CONFIG.foundingSpotsLeft).toBe(6);
    expect(SEPTIC_CONFIG.offerEndsIso).toBe("2027-01-01T00:00:00-06:00");
    expect(SEPTIC_CONFIG.bundleOneTimeStandard).toBe(598);
    expect(SEPTIC_CONFIG.foundingLockMonths).toBe(12);
    expect(SEPTIC_CONFIG.includedMinutes).toBe(300);
    expect(SEPTIC_CONFIG.overagePerMinute).toBe(0.35);
    expect(SEPTIC_CONFIG.setupExisting).toBe(149);
    expect(SEPTIC_CONFIG.setupWithWebsite).toBe(99);
    expect(SEPTIC_CONFIG.pilotWaiverSpots).toBe(5);
    expect(SEPTIC_CONFIG.websiteStandard).toBe(499);
    expect(SEPTIC_CONFIG.websiteTemplate).toBe(399);
    expect(SEPTIC_CONFIG.websiteCareMonthly).toBe(49);
    expect(SEPTIC_CONFIG.smsAlertsMonthly).toBe(19);
    expect(SEPTIC_CONFIG.pilotDays).toBe(14);
    expect(SEPTIC_CONFIG.avgPumpOutJob).toBe(423);
    expect(SEPTIC_CONFIG.demoUrl).toBe("https://septic.incodet.com");
  });

  it("computes countdown accurately before and after Jan 1, 2027 US Central", () => {
    const target = Date.parse("2027-01-01T00:00:00-06:00");
    const active = getOfferCountdown(target - (2 * 86400 + 3 * 3600 + 4 * 60 + 5) * 1000);
    expect(active).toEqual({
      expired: false,
      days: 2,
      hours: 3,
      minutes: 4,
      seconds: 5,
    });

    const atExpiry = getOfferCountdown(target);
    expect(atExpiry).toEqual({
      expired: true,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    });

    const afterExpiry = getOfferCountdown(target + 60_000);
    expect(afterExpiry.expired).toBe(true);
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
    expect(septicFaqs).toHaveLength(9);
    expect(septicOwnerSample.alertLine).toBe(
      "URGENT BACKUP, Dana Whitlock, 817-555-0142, 123 Oak Rd Boerne TX, sewage in shower, today 9am requested",
    );
  });

  it("excludes banned claims and fake pricing across /septic files", () => {
    const combined = [
      readRepoFile("src/config/septic.ts"),
      readRepoFile("src/components/septic/OfferUrgencyBar.tsx"),
      readRepoFile("src/components/septic/useFoundingOfferCountdown.ts"),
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
    expect(combined).toContain("Offer ended");
    expect(combined).toContain("New Year Founding Offer");
    expect(combined).toContain("septic_hero_bright_right");
    expect(combined).toContain("septic_owner_phone_clean");
    expect(combined).toContain("optional (extra");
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

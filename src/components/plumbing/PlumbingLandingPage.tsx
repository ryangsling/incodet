import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  ExternalLink,
  Headphones,
  Menu,
  MessageSquare,
  Phone,
  PhoneMissed,
  PhoneOff,
  Plus,
  ShieldCheck,
  Users,
  Voicemail,
  Wrench,
  X,
} from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import crewCtaImg from "@/assets/images/plumbing_crew_cta_1798732855939.jpg";
import heroImg from "@/assets/images/plumbing_hero_van_1798732854828.jpg";
import ownerFieldImg from "@/assets/images/plumbing_owner_field_clean_1798732874496.jpg";
import { PillLink, pillButton } from "@/components/site/Button";
import { Logo } from "@/components/site/Logo";
import { Card, PillBadge, Reveal, Section, SectionHeading } from "@/components/site/primitives";
import {
  PLUMBING_CONFIG,
  plumbingCallStats,
  plumbingCompareRows,
  plumbingDemoScenarios,
  plumbingFaqs,
  plumbingHowSteps,
  plumbingPainCards,
  trackPlumbingEvent,
} from "@/config/plumbing";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";
import { PlumbingMissedCallCalc } from "./PlumbingMissedCallCalc";
import { PlumbingOwnerPhoneMockup } from "./PlumbingOwnerPhoneMockup";
import { PlumbingPromoStrip } from "./PlumbingPromoStrip";

const painIcons = {
  "under-sink": Wrench,
  "after-hours": Voicemail,
  "shared-leads": Users,
  "office-overloaded": PhoneOff,
} as const;

const navItems = [
  { href: "#top", label: "Plumbing" },
  { href: "#demo", label: "Demo" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
] as const;

export function PlumbingLandingPage() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeScenarioId, setActiveScenarioId] = useState<string>(
    plumbingDemoScenarios[0]?.id ?? "burst-pipe-night",
  );
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const pricingRef = useRef<HTMLDivElement>(null);
  const pricingTracked = useRef(false);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        setScrolled(window.scrollY > 24);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const el = pricingRef.current;
    if (!el || pricingTracked.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting && !pricingTracked.current) {
          pricingTracked.current = true;
          trackPlumbingEvent("pricing_view");
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const activeScenario =
    plumbingDemoScenarios.find((s) => s.id === activeScenarioId) ?? plumbingDemoScenarios[0]!;

  const agentBarPct = Math.round(
    (PLUMBING_CONFIG.agentFirst3Monthly / PLUMBING_CONFIG.avgCallLow) * 100,
  );

  return (
    <div id="top" className="min-h-screen overflow-x-clip bg-background pb-24 text-body md:pb-0">
      {/* 1. Header + Promo Strip */}
      <div className="sticky top-0 z-50">
        <header
          data-theme={scrolled ? "light" : "dark"}
          className={cn(
            "border-b transition-colors duration-300",
            scrolled
              ? "border-border bg-background/95 backdrop-blur-md"
              : "border-hairline-dark bg-dark text-on-dark",
          )}
        >
          <div className="container-site flex h-14 items-center justify-between gap-4 md:h-16">
            <Link
              to="/"
              aria-label="Incodet home"
              className="inline-flex shrink-0 items-center rounded-md"
            >
              <Logo tone={scrolled ? "ink" : "white"} animated className="h-7 w-auto md:h-9" />
            </Link>

            <nav
              aria-label="Plumbing page navigation"
              className="hidden items-center gap-7 md:flex"
            >
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "shrink-0 type-small font-medium whitespace-nowrap transition-colors",
                    scrolled ? "text-body hover:text-ink" : "text-on-dark-muted hover:text-on-dark",
                  )}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex shrink-0 items-center gap-2">
              <PillLink
                to="/booking"
                search={{ service: "ai-calling-agent" }}
                size="sm"
                variant={scrolled ? "primary" : "primary-inverted"}
                onClick={() => trackPlumbingEvent("book_click", { location: "header" })}
                className="hidden md:inline-flex"
              >
                Book 12-min walkthrough
              </PillLink>
              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-expanded={mobileMenuOpen}
                aria-controls="plumbing-mobile-nav"
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                className={cn(
                  "flex size-11 shrink-0 items-center justify-center rounded-full md:hidden",
                  scrolled ? "text-ink hover:bg-bg-soft" : "text-on-dark hover:bg-on-dark/10",
                )}
              >
                {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <nav
              id="plumbing-mobile-nav"
              aria-label="Mobile plumbing navigation"
              className="border-t border-border bg-background px-4 pt-3 pb-5 text-ink md:hidden"
            >
              <div className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex min-h-[48px] items-center rounded-card-sm px-3 text-[18px] font-medium hover:bg-bg-soft"
                  >
                    {item.label}
                  </a>
                ))}
                <PillLink
                  to="/booking"
                  search={{ service: "ai-calling-agent" }}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    trackPlumbingEvent("book_click", { location: "header_mobile" });
                  }}
                  className="mt-2 w-full"
                >
                  Book 12-min walkthrough
                </PillLink>
              </div>
            </nav>
          )}
        </header>

        <PlumbingPromoStrip />
      </div>

      {/* 2. Hero */}
      <section
        data-theme="dark"
        className="relative flex min-h-[540px] items-end overflow-hidden bg-dark text-on-dark sm:min-h-[600px] md:min-h-[min(calc(100svh-104px),720px)] md:items-center"
      >
        {!heroImgFailed && (
          <img
            src={heroImg}
            alt="White unbranded plumbing van in a US driveway at night"
            width={1376}
            height={768}
            decoding="async"
            fetchPriority="high"
            onError={() => setHeroImgFailed(true)}
            className="absolute inset-0 h-full w-full object-cover object-[76%_35%] sm:object-[72%_40%] md:object-[right_center]"
          />
        )}
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-b from-dark/25 via-dark/55 to-dark/92 md:bg-gradient-to-r md:from-dark/92 md:via-dark/55 md:via-[46%] md:to-transparent"
        />

        <div className="container-site relative z-10 py-8 sm:py-12 md:py-16">
          <div className="max-w-xl lg:max-w-[540px]">
            <span className="inline-flex items-center rounded-full border border-on-dark/25 bg-dark/65 px-3.5 py-1 text-[13px] font-medium text-on-dark sm:px-4 sm:py-1.5 sm:type-small">
              For US plumbing companies · owner-led shops
            </span>
            <h1 className="type-h1 mt-4 text-on-dark sm:mt-5">
              Burst pipe at 2am?
              <br />
              <span className="font-accent font-normal italic">Wyatt picks up.</span>
            </h1>
            <p className="mt-3 max-w-md text-[17px] leading-[1.4] text-on-dark/90 sm:mt-4 sm:text-[19px]">
              24/7 overflow and after-hours answering on your existing number.
            </p>

            <div className="mt-6 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
              <a
                href={PLUMBING_CONFIG.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackPlumbingEvent("demo_click", { location: "hero" })}
                className={cn(
                  pillButton({ variant: "primary-inverted", size: "lg" }),
                  "h-12 w-full sm:h-14 sm:w-auto",
                )}
              >
                Talk to Wyatt demo
                <ArrowUpRight aria-hidden className="size-4" />
              </a>
              <PillLink
                to="/booking"
                search={{ service: "ai-calling-agent" }}
                variant="secondary-inverted"
                size="lg"
                onClick={() => trackPlumbingEvent("book_click", { location: "hero" })}
                className="h-12 w-full bg-dark/55 sm:h-14 sm:w-auto"
              >
                Book 12-min walkthrough
                <ArrowRight aria-hidden className="size-4" />
              </PillLink>
            </div>

            <p className="mt-4 text-[13px] text-on-dark/80 sm:mt-5 sm:type-small">
              No contract · Setup done for you
            </p>
          </div>
        </div>
      </section>

      {/* 3. Field Reality + What the call data shows */}
      <Section theme="light">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-12">
          <Reveal>
            <div className="overflow-hidden rounded-card border border-border bg-bg-soft shadow-soft">
              <img
                src={ownerFieldImg}
                alt="Smiling plumbing business owner in a work shirt beside a service van, a plumber carrying a toolbox in the background"
                width={1200}
                height={900}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover object-top"
              />
            </div>
          </Reveal>

          <div>
            <Reveal>
              <PillBadge>Field reality</PillBadge>
              <h2 className="type-h2 mt-5">Where good plumbing jobs slip away</h2>
              <p className="mt-4 type-body text-body">
                Built for owner-led shops that stay busy in the field.
              </p>
            </Reveal>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {plumbingPainCards.map((card, idx) => {
                const Icon = painIcons[card.id] ?? PhoneMissed;
                return (
                  <Reveal key={card.id} delay={idx * 50}>
                    <Card size="sm" className="flex h-full flex-col">
                      <span className="flex size-10 items-center justify-center rounded-full bg-bg-soft text-ink">
                        <Icon aria-hidden className="size-4" strokeWidth={1.75} />
                      </span>
                      <h3 className="mt-4 text-[18px] leading-snug font-medium text-ink">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-[15px] leading-[1.5] text-body">{card.detail}</p>
                    </Card>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>

        {/* What the call data shows strip */}
        <Reveal delay={80} className="mt-12 border-t border-border pt-10">
          <h3 className="text-center text-[20px] font-medium text-ink md:text-left">
            What the call data shows
          </h3>
          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
            {plumbingCallStats.map((stat) => (
              <div
                key={stat.value}
                className="flex flex-col rounded-card-sm border border-border bg-bg-soft p-4 sm:p-5"
              >
                <p className="text-[24px] leading-tight font-medium tracking-tight text-[#2563EB] tabular-nums sm:text-[28px]">
                  {stat.value}
                </p>
                <p className="mt-2 text-[14px] leading-[1.45] text-body">{stat.text}</p>
                <p className="mt-auto pt-3 text-[12px] text-muted-foreground">
                  {stat.sources.length > 1 ? "Sources: " : "Source: "}
                  {stat.sources.map((src, i) => (
                    <span key={src.label}>
                      {i > 0 && " and "}
                      <a
                        href={src.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-border underline-offset-2 transition-colors hover:text-[#2563EB]"
                      >
                        {src.label}
                      </a>
                    </span>
                  ))}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </Section>

      {/* 4. Simple Math + Missed Call Calculator */}
      <Section theme="soft">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16">
          <Reveal>
            <PillBadge>Simple math</PillBadge>
            <h2 className="type-h2 mt-5">One saved call pays twice</h2>
            <p className="mt-5 text-[19px] font-medium text-ink">
              One saved plumbing call a month pays for Wyatt twice.
            </p>
            <p className="mt-4 type-body text-body">
              A residential plumbing call runs about{" "}
              <a
                href={PLUMBING_CONFIG.avgCallRangeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-ink underline decoration-[#2563EB] underline-offset-4 hover:text-[#2563EB]"
              >
                $300 to $500
              </a>
              .
            </p>
          </Reveal>

          <Reveal delay={80}>
            <Card>
              <div className="space-y-7">
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-[16px] font-medium text-ink">
                      1 plumbing call, low end
                    </span>
                    <span className="text-[32px] leading-none font-medium tracking-tight text-ink tabular-nums">
                      ${PLUMBING_CONFIG.avgCallLow}
                    </span>
                  </div>
                  <div className="mt-3 h-4 w-full overflow-hidden rounded-full bg-bg-soft">
                    <div className="h-full w-full rounded-full bg-ink" />
                  </div>
                </div>

                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-[16px] font-medium text-ink">
                      Wyatt per month · First 3 clients
                    </span>
                    <span className="text-[32px] leading-none font-medium tracking-tight text-ink tabular-nums">
                      ${PLUMBING_CONFIG.agentFirst3Monthly}
                    </span>
                  </div>
                  <div className="mt-3 h-4 w-full overflow-hidden rounded-full bg-bg-soft">
                    <div
                      className="h-full rounded-full bg-[#2563EB]"
                      style={{ width: `${agentBarPct}%` }}
                    />
                  </div>
                </div>
              </div>
            </Card>

            <PlumbingMissedCallCalc />
          </Reveal>
        </div>
      </Section>

      {/* 5. How It Works */}
      <Section theme="light">
        <SectionHeading title="Four simple steps. You barely lift a finger.">
          Done-for-you setup with a plumbing-tuned script. We maintain it for you.
        </SectionHeading>

        <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {plumbingHowSteps.map((step, idx) => (
            <Reveal key={step.number} delay={idx * 60}>
              <li className="flex h-full flex-col rounded-card border border-border bg-bg-soft p-6 md:p-7">
                <span className="type-small font-medium text-muted-foreground tabular-nums">
                  {step.number}
                </span>
                <h3 className="mt-4 text-[21px] leading-snug font-medium text-ink">{step.title}</h3>
                <p className="mt-3 text-[16px] leading-[1.5] text-body">{step.detail}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* 6. What Lands On Your Phone */}
      <Section id="owner-view" theme="soft">
        <SectionHeading title="What lands on your phone" className="mb-12">
          Clean, structured alerts instead of messy voicemails.
        </SectionHeading>

        <PlumbingOwnerPhoneMockup />
      </Section>

      {/* 7. Live Demo */}
      <Section id="demo" theme="dark">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-14">
          <Reveal>
            <span className="inline-flex items-center rounded-full border border-hairline-dark bg-dark-card px-4 py-1.5 type-small font-medium text-on-dark">
              Live demo
            </span>
            <h2 className="type-h2 mt-5 text-on-dark">Try Wyatt yourself before spending a dime</h2>
            <p className="mt-5 type-body text-on-dark-muted">
              Test the live demo built for{" "}
              <strong className="font-medium text-on-dark">{PLUMBING_CONFIG.demoCompany}</strong> at{" "}
              <span className="font-medium text-on-dark">plumbing.incodet.com</span>. Same rules run
              on voice and website chat.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={PLUMBING_CONFIG.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackPlumbingEvent("demo_click", { location: "demo_section" })}
                className={cn(pillButton({ variant: "primary-inverted", size: "lg" }))}
              >
                Talk to Wyatt
                <ExternalLink aria-hidden className="size-4" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="grid gap-3">
              <p className="type-small font-medium text-on-dark-muted">3 scenarios to try</p>
              {plumbingDemoScenarios.map((scenario) => {
                const selected = scenario.id === activeScenario.id;
                return (
                  <button
                    key={scenario.id}
                    type="button"
                    onClick={() => {
                      setActiveScenarioId(scenario.id);
                      trackPlumbingEvent("demo_click", {
                        location: "scenario_card",
                        scenario: scenario.id,
                      });
                    }}
                    className={cn(
                      "w-full rounded-card-sm border p-5 text-left transition-colors",
                      selected
                        ? "border-on-dark bg-dark-card text-on-dark"
                        : "border-hairline-dark bg-dark text-on-dark-muted hover:border-on-dark/40",
                    )}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-[19px] font-medium text-on-dark">{scenario.title}</h3>
                      <span
                        className={cn(
                          "rounded-full px-3 py-0.5 text-[12px] font-medium",
                          selected
                            ? "bg-mint text-mint-ink"
                            : "border border-hairline-dark text-on-dark-muted",
                        )}
                      >
                        {scenario.tag}
                      </span>
                    </div>
                    <p className="mt-2.5 text-[16px] leading-[1.5] text-on-dark">
                      {scenario.prompt}
                    </p>
                    <p className="mt-2 type-small text-on-dark-muted">{scenario.whatToWatch}</p>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>
      </Section>

      {/* 8. Pricing */}
      <Section id="pricing" theme="light">
        <div ref={pricingRef}>
          <SectionHeading title="Simple, transparent pricing">
            Buy a website and try Wyatt for one month free. We waive the setup fee. All prices are
            in USD.
          </SectionHeading>

          <div className="mt-12 grid items-stretch gap-5 lg:grid-cols-3">
            {/* Card 1: Website */}
            <Reveal delay={0}>
              <article className="flex h-full flex-col rounded-card border border-border bg-bg-soft p-7 md:p-8">
                <h3 className="type-h3">Website</h3>
                <p className="mt-8 text-[36px] leading-none font-medium tracking-tight text-ink tabular-nums sm:text-[44px]">
                  ${PLUMBING_CONFIG.websiteFirst3} one time
                </p>
                <p className="mt-2 type-small text-muted-foreground tabular-nums">
                  First 3 clients · Regular ${PLUMBING_CONFIG.websiteRegular}
                </p>
                <ul className="mt-8 flex flex-1 flex-col gap-3">
                  <PricingItem>You own your website and domain</PricingItem>
                  <PricingItem>One free month of Wyatt with setup included</PricingItem>
                  <PricingItem>
                    Optional website care for ${PLUMBING_CONFIG.websiteCareMonthly}/mo
                  </PricingItem>
                </ul>
                <PillLink
                  to="/booking"
                  search={{ service: "ai-calling-agent" }}
                  variant="secondary"
                  onClick={() => trackPlumbingEvent("book_click", { location: "pricing_website" })}
                  className="mt-8 w-full"
                >
                  Book 12-min walkthrough
                </PillLink>
              </article>
            </Reveal>

            {/* Card 2: Wyatt Agent */}
            <Reveal delay={80}>
              <article className="flex h-full flex-col rounded-card border border-border bg-bg-soft p-7 md:p-8">
                <h3 className="type-h3">Wyatt Agent</h3>
                <p className="mt-8 text-[36px] leading-none font-medium tracking-tight text-ink tabular-nums sm:text-[44px]">
                  ${PLUMBING_CONFIG.agentFirst3Monthly}/mo
                </p>
                <p className="mt-2 type-small text-muted-foreground tabular-nums">
                  First 3 clients · Regular ${PLUMBING_CONFIG.agentRegularMonthly}/mo
                </p>
                <ul className="mt-8 flex flex-1 flex-col gap-3">
                  <PricingItem>24/7 call answering and website chat</PricingItem>
                  <PricingItem>
                    {PLUMBING_CONFIG.includedMinutes} call minutes per month
                  </PricingItem>
                  <PricingItem>
                    ${PLUMBING_CONFIG.agentSetupStandalone} one-time setup without a website
                    purchase
                  </PricingItem>
                </ul>
                <PillLink
                  to="/booking"
                  search={{ service: "ai-calling-agent" }}
                  onClick={() => trackPlumbingEvent("book_click", { location: "pricing_agent" })}
                  className="mt-8 w-full"
                >
                  Book 12-min walkthrough
                </PillLink>
              </article>
            </Reveal>

            {/* Card 3: Website + Wyatt */}
            <Reveal delay={160}>
              <article className="flex h-full flex-col rounded-card bg-dark p-7 text-on-dark-muted shadow-pill md:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="type-h3 text-on-dark">Website + Wyatt</h3>
                  <span className="rounded-full bg-mint px-3 py-1 type-small font-medium text-mint-ink">
                    First month free
                  </span>
                </div>
                <p className="mt-8 text-[36px] leading-none font-medium tracking-tight text-on-dark tabular-nums sm:text-[44px]">
                  ${PLUMBING_CONFIG.websiteFirst3} one time
                </p>
                <p className="mt-2 type-small text-on-dark-muted tabular-nums">
                  First 3 clients · Regular ${PLUMBING_CONFIG.websiteRegular}
                </p>
                <ul className="mt-8 flex flex-1 flex-col gap-3">
                  <PricingItem dark>$0 setup and one free month of Wyatt</PricingItem>
                  <PricingItem dark>
                    Keep Wyatt for ${PLUMBING_CONFIG.agentFirst3Monthly}/mo for the first 3 clients,
                    or ${PLUMBING_CONFIG.agentRegularMonthly}/mo at the regular rate
                  </PricingItem>
                  <PricingItem dark>Keep your website even if you cancel Wyatt</PricingItem>
                </ul>
                <PillLink
                  to="/booking"
                  search={{ service: "ai-calling-agent" }}
                  variant="primary-inverted"
                  onClick={() => trackPlumbingEvent("book_click", { location: "pricing_bundle" })}
                  className="mt-8 w-full"
                >
                  Book 12-min walkthrough
                </PillLink>
              </article>
            </Reveal>
          </div>

          <p className="mt-6 text-center type-small text-muted-foreground tabular-nums">
            Overage ${PLUMBING_CONFIG.overagePerMinute.toFixed(2)}/min · SMS alerts +$
            {PLUMBING_CONFIG.smsAlertsMonthly}/mo · Care +${PLUMBING_CONFIG.websiteCareMonthly}/mo
            optional · No contract, cancel anytime.
          </p>
        </div>
      </Section>

      {/* 9. Comparison Table */}
      <Section theme="soft">
        <SectionHeading title="How Incodet compares" />

        <Reveal className="mt-12">
          <div className="hidden overflow-x-auto rounded-card border border-border bg-background md:block">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">
                Comparison of DIY AI, human answering, and Incodet
              </caption>
              <thead>
                <tr className="border-b border-border">
                  <th scope="col" className="p-5 type-small font-medium text-muted-foreground">
                    Feature
                  </th>
                  <th scope="col" className="p-5 text-[18px] font-medium text-ink">
                    DIY AI
                  </th>
                  <th scope="col" className="p-5 text-[18px] font-medium text-ink">
                    Human answering
                  </th>
                  <th scope="col" className="bg-bg-soft p-5 text-[18px] font-medium text-ink">
                    Incodet managed
                  </th>
                </tr>
              </thead>
              <tbody>
                {plumbingCompareRows.map((row) => (
                  <tr key={row.feature} className="border-b border-border last:border-0">
                    <th scope="row" className="p-5 text-[16px] font-medium text-ink">
                      {row.feature}
                    </th>
                    <td className="p-5 text-[15px] text-body">{row.diy}</td>
                    <td className="p-5 text-[15px] text-body">{row.human}</td>
                    <td className="bg-bg-soft p-5 text-[15px] font-medium text-ink">
                      {row.incodet}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col gap-4 md:hidden">
            {plumbingCompareRows.map((row) => (
              <div
                key={row.feature}
                className="rounded-card-sm border border-border bg-background p-5"
              >
                <h3 className="text-[18px] font-medium text-ink">{row.feature}</h3>
                <dl className="mt-3 divide-y divide-border text-[15px]">
                  <div className="pb-2.5">
                    <dt className="text-[12px] font-medium text-mint-ink uppercase">
                      Incodet managed
                    </dt>
                    <dd className="mt-0.5 font-medium text-ink">{row.incodet}</dd>
                  </div>
                  <div className="py-2.5">
                    <dt className="text-[12px] text-muted-foreground">DIY AI</dt>
                    <dd className="text-body">{row.diy}</dd>
                  </div>
                  <div className="pt-2.5">
                    <dt className="text-[12px] text-muted-foreground">Human answering</dt>
                    <dd className="text-body">{row.human}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </Reveal>
      </Section>

      {/* 10. FAQ */}
      <Section id="faq" theme="light" containerClassName="max-w-3xl">
        <SectionHeading title="FAQ" />

        <AccordionPrimitive.Root
          type="single"
          collapsible
          onValueChange={(value) => {
            if (value) trackPlumbingEvent("faq_open", { item: value });
          }}
          className="mt-10 flex flex-col gap-3"
        >
          {plumbingFaqs.map((faq, index) => (
            <AccordionPrimitive.Item
              key={faq.question}
              value={`faq-${index}`}
              className="rounded-card-sm border border-border bg-background"
            >
              <AccordionPrimitive.Header>
                <AccordionPrimitive.Trigger className="group flex min-h-[58px] w-full items-center justify-between gap-4 rounded-card-sm px-6 py-4 text-left text-[17px] font-medium text-ink sm:text-[18px]">
                  <span>{faq.question}</span>
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-bg-soft">
                    <Plus
                      aria-hidden
                      className="size-4 transition-transform duration-500 ease-[var(--ease)] group-data-[state=open]:rotate-45"
                    />
                  </span>
                </AccordionPrimitive.Trigger>
              </AccordionPrimitive.Header>
              <AccordionPrimitive.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                <div className="px-6 pb-5 text-[16px] leading-[1.55] text-body">{faq.answer}</div>
              </AccordionPrimitive.Content>
            </AccordionPrimitive.Item>
          ))}
        </AccordionPrimitive.Root>
      </Section>

      {/* 11. Closing CTA */}
      <section data-theme="dark" className="relative overflow-hidden bg-dark text-on-dark">
        <img
          src={crewCtaImg}
          alt="Two smiling plumbers beside a white unbranded service van"
          width={1408}
          height={768}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-[50%_25%]"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-dark/92 via-dark/78 to-dark/70"
        />

        <div className="container-site relative z-10 max-w-4xl py-20 text-center md:py-28">
          <Reveal>
            <span className="inline-flex items-center rounded-full bg-mint px-4 py-1.5 type-small font-medium text-mint-ink">
              One free month of Wyatt with every website
            </span>
            <h2 className="type-h2 mt-6 text-on-dark">
              Bring your service ZIP to a{" "}
              <span className="font-accent font-normal italic">12-minute walkthrough</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl type-body text-on-dark/85">
              See how Wyatt handles overflow and after-hours calls for your area.
            </p>

            <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <PillLink
                to="/booking"
                search={{ service: "ai-calling-agent" }}
                variant="primary-inverted"
                size="lg"
                onClick={() => trackPlumbingEvent("book_click", { location: "final_cta" })}
              >
                Book 12-min walkthrough
                <ArrowRight aria-hidden className="size-4" />
              </PillLink>
              <a
                href={PLUMBING_CONFIG.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackPlumbingEvent("demo_click", { location: "final_cta" })}
                className={cn(
                  pillButton({ variant: "secondary-inverted", size: "lg" }),
                  "bg-dark/45",
                )}
              >
                Talk to Wyatt demo
                <ArrowUpRight aria-hidden className="size-4" />
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 type-small text-on-dark/80">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck aria-hidden className="size-4 text-on-dark" />
                No contract
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock aria-hidden className="size-4 text-on-dark" />
                No agent setup fee with a website
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Headphones aria-hidden className="size-4 text-on-dark" />
                Setup done for you
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 12. Footer */}
      <footer className="border-t border-border bg-background text-body" data-theme="light">
        <div className="container-site py-12 md:py-16">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div>
              <Link
                to="/"
                aria-label="Incodet home"
                className="inline-flex items-center rounded-md"
              >
                <Logo className="h-8 w-auto" />
              </Link>
              <p className="mt-3 type-small text-muted-foreground">
                Smart websites and AI receptionist built for independent US plumbing companies.
              </p>
            </div>

            <nav
              aria-label="Plumbing footer links"
              className="flex flex-wrap items-center gap-x-6 gap-y-3 type-small"
            >
              <a
                href={site.siteUrl}
                className="inline-flex min-h-[44px] items-center hover:text-ink"
              >
                incodet.com
              </a>
              <a
                href={PLUMBING_CONFIG.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackPlumbingEvent("demo_click", { location: "footer" })}
                className="inline-flex min-h-[44px] items-center hover:text-ink"
              >
                Plumbing demo
              </a>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex min-h-[44px] items-center hover:text-ink"
              >
                {site.email}
              </a>
              <Link to="/privacy" className="inline-flex min-h-[44px] items-center hover:text-ink">
                Privacy
              </Link>
              <Link to="/terms" className="inline-flex min-h-[44px] items-center hover:text-ink">
                Terms
              </Link>
            </nav>
          </div>

          <div className="mt-8 border-t border-border pt-6 type-small text-muted-foreground">
            <p>© 2026 Incodet. Demo business (Bluestem Ridge Plumbing) is fictional.</p>
          </div>
        </div>
      </footer>

      {/* Sticky Bottom Mobile Bar */}
      <nav
        aria-label="Quick actions"
        className="fixed right-0 bottom-0 left-0 z-50 border-t border-hairline-dark bg-dark px-1.5 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] shadow-pill md:hidden"
      >
        <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)_minmax(0,0.75fr)] gap-1.5">
          <a
            href={PLUMBING_CONFIG.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackPlumbingEvent("call_click", { location: "mobile_sticky_bar" })}
            className="flex min-h-[48px] min-w-0 items-center justify-center gap-1 rounded-full border border-hairline-dark bg-dark-card px-2 text-[13px] font-medium whitespace-nowrap text-on-dark sm:gap-1.5 sm:text-[14px]"
          >
            <Phone aria-hidden className="size-3.5 shrink-0 sm:size-4" />
            <span>Call Demo</span>
          </a>
          <a
            href={PLUMBING_CONFIG.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackPlumbingEvent("demo_click", { location: "mobile_sticky_bar" })}
            className="flex min-h-[48px] min-w-0 items-center justify-center gap-1 rounded-full border border-hairline-dark bg-dark-card px-2 text-[13px] font-medium whitespace-nowrap text-on-dark sm:gap-1.5 sm:text-[14px]"
          >
            <MessageSquare aria-hidden className="size-3.5 shrink-0 sm:size-4" />
            <span>Talk to Wyatt</span>
          </a>
          <Link
            to="/booking"
            search={{ service: "ai-calling-agent" }}
            onClick={() => trackPlumbingEvent("book_click", { location: "mobile_sticky_bar" })}
            className="flex min-h-[48px] min-w-0 items-center justify-center rounded-full bg-background px-2 text-[13px] font-medium whitespace-nowrap text-ink sm:text-[14px]"
          >
            Book
          </Link>
        </div>
      </nav>
    </div>
  );
}

function PricingItem({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <li className={cn("flex items-start gap-3 text-[16px]", dark ? "text-on-dark" : "text-ink")}>
      <Check aria-hidden className="mt-1 size-4 shrink-0" />
      <span>{children}</span>
    </li>
  );
}

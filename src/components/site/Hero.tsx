import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-motion";
import { cn } from "@/lib/utils";
import { Accent } from "./Accent";

const STAGE_W = 1920;
const STAGE_H = 1072;
const SCREEN_W = 480;
const SCREEN_H = 336;
// Computed homography mapping (0,0)-(480,336) onto the exact MacBook display corners in 1920x1072 hero stills
const SCREEN_MATRIX =
  "matrix3d(0.55606781, 0.05591408, 0, 0.00014398, 0.01211927, 0.40038723, 0, -0.00003607, 0, 0, 1, 0, 837.8, 637.4, 0, 1)";

const DEMO_SCREENS = [
  { src: "/images/case-studies/western-cars-brighton.webp", label: "Western Cars Brighton" },
  { src: "/images/case-studies/northpoint-dental.webp", label: "Northpoint Dental" },
  { src: "/images/case-studies/bloom-studio.webp", label: "Bloom Studio" },
  { src: "/images/case-studies/barkers-executive.webp", label: "Barkers Executive" },
];

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function Hero() {
  const reduced = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"day" | "dark">("day");
  const [isPulling, setIsPulling] = useState(false);
  const [stageScale, setStageScale] = useState<number | null>(null);
  const [activeScreen, setActiveScreen] = useState(0);
  const pullTimerRef = useRef<number | null>(null);
  const switchTimerRef = useRef<number | null>(null);

  useEffect(() => {
    document.documentElement.dataset["heroMode"] = mode;
    window.dispatchEvent(new CustomEvent("hero-mode-change", { detail: mode }));
  }, [mode]);

  const toggleMode = useCallback(() => {
    if (reduced) {
      setMode((prev) => (prev === "day" ? "dark" : "day"));
      return;
    }

    setIsPulling(true);

    if (pullTimerRef.current) window.clearTimeout(pullTimerRef.current);
    if (switchTimerRef.current) window.clearTimeout(switchTimerRef.current);

    switchTimerRef.current = window.setTimeout(() => {
      setMode((prev) => (prev === "day" ? "dark" : "day"));
    }, 120);

    pullTimerRef.current = window.setTimeout(() => {
      setIsPulling(false);
    }, 280);
  }, [reduced]);

  useEffect(() => {
    const onToggle = () => toggleMode();
    window.addEventListener("hero-mode-toggle", onToggle);
    return () => {
      window.removeEventListener("hero-mode-toggle", onToggle);
      if (pullTimerRef.current) window.clearTimeout(pullTimerRef.current);
      if (switchTimerRef.current) window.clearTimeout(switchTimerRef.current);
    };
  }, [toggleMode]);

  useIsoLayoutEffect(() => {
    const el = bgRef.current;
    if (!el) return;
    const measure = () => {
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      setStageScale(Math.max(r.width / STAGE_W, r.height / STAGE_H));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setActiveScreen((prev) => (prev + 1) % DEMO_SCREENS.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, [reduced]);

  return (
    <section
      ref={sectionRef}
      data-theme="dark"
      aria-labelledby="hero-title"
      suppressHydrationWarning
      className="hero relative flex h-svh min-h-[640px] w-full items-start justify-center overflow-hidden bg-dark"
    >
      {/* Blur overlays top and bottom */}
      <div className="blur-overlay blur-overlay-top" />
      <div className="blur-overlay blur-overlay-bottom" />

      {/* Locked Light/Dark hero scenes with perspective-aligned laptop demo screen */}
      <div
        ref={bgRef}
        aria-hidden="true"
        suppressHydrationWarning
        className={cn("hero-bg bg-front origin-center overflow-hidden", isPulling && "pull-down")}
      >
        <img
          src="/images/hero/hero-bg.webp"
          alt=""
          width={STAGE_W}
          height={STAGE_H}
          decoding="async"
          fetchPriority="high"
          className={cn(
            "pointer-events-none absolute inset-0 size-full object-cover object-center transition-opacity duration-500 ease-out",
            mode === "day" ? "opacity-100" : "opacity-0",
          )}
        />
        <img
          src="/images/hero/hero-bg-night.webp"
          alt=""
          width={STAGE_W}
          height={STAGE_H}
          decoding="async"
          className={cn(
            "pointer-events-none absolute inset-0 size-full object-cover object-center transition-opacity duration-500 ease-out",
            mode === "dark" ? "opacity-100" : "opacity-0",
          )}
        />

        {/* Perspective-locked screen preview matching object-cover scale of the hero images */}
        <div
          data-hero-laptop-stage
          className={cn(
            "pointer-events-none absolute top-1/2 left-1/2 origin-center transition-opacity duration-300",
            stageScale ? "opacity-100" : "opacity-0",
          )}
          style={{
            width: `${STAGE_W}px`,
            height: `${STAGE_H}px`,
            transform: `translate(-50%, -50%) scale(${stageScale ?? 1})`,
          }}
        >
          <div
            data-hero-laptop-screen
            className="absolute top-0 left-0 overflow-hidden rounded-[6px] bg-white shadow-[inset_0_0_8px_rgba(0,0,0,0.22)]"
            style={{
              width: `${SCREEN_W}px`,
              height: `${SCREEN_H}px`,
              transformOrigin: "0 0",
              transform: SCREEN_MATRIX,
            }}
          >
            {DEMO_SCREENS.map((screen, idx) => {
              const isActive = idx === activeScreen;
              return (
                <img
                  key={screen.src}
                  src={screen.src}
                  alt=""
                  width={1440}
                  height={900}
                  decoding="async"
                  className={cn(
                    "absolute inset-0 size-full object-cover object-top transition-all duration-700 ease-out",
                    isActive ? "opacity-100" : "opacity-0",
                    mode === "dark" && "brightness-[0.88] contrast-[1.05]",
                  )}
                  style={{
                    transform:
                      !reduced && isActive
                        ? "scale(1.04) translateY(-1%)"
                        : "scale(1) translateY(0)",
                  }}
                />
              );
            })}
            {/* Subtle glass reflection sheen across laptop display */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(125deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.04) 42%, rgba(0,0,0,0.06) 100%)",
              }}
            />
          </div>
        </div>
      </div>

      {/* Upper-center copy kept clear of the laptop screen */}
      <div className="container-site relative z-10 flex flex-col items-center px-4 pt-28 text-center sm:pt-32 md:pt-36 lg:pt-40">
        <h1
          id="hero-title"
          className="type-h1 animate-hero-title max-w-[880px] font-medium tracking-tight text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.75)] lg:text-[76px] lg:leading-[1.06]"
        >
          Your Business
          <br />
          <Accent>Never Sleeps</Accent>
        </h1>

        <div className="animate-hero-subtitle mt-5 max-w-[640px] sm:mt-6">
          <p className="type-body font-normal text-[16px] leading-relaxed text-white/90 drop-shadow-[0_1px_8px_rgba(0,0,0,0.75)] text-balance sm:text-[18px]">
            Booking websites and 24/7 AI voice calling agents for septic, plumbing, roofing, and
            HVAC companies in the US.
          </p>
        </div>
      </div>
    </section>
  );
}

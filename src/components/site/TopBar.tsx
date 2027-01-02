import { Link, useRouterState } from "@tanstack/react-router";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";
import { PillLink } from "./Button";

/** Non-sticky top bar, transparent so it sits over the hero. */
export function TopBar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isHome = pathname === "/";
  const [heroMode, setHeroMode] = useState<"day" | "dark">("day");

  useEffect(() => {
    if (!isHome) return;
    if (document.documentElement.dataset["heroMode"] === "dark") {
      setHeroMode("dark");
    } else {
      setHeroMode("day");
    }
    const onModeChange = (e: Event) => {
      const next = (e as CustomEvent<"day" | "dark">).detail;
      if (next === "day" || next === "dark") setHeroMode(next);
    };
    window.addEventListener("hero-mode-change", onModeChange);
    return () => window.removeEventListener("hero-mode-change", onModeChange);
  }, [isHome]);

  const isDark = heroMode === "dark";

  return (
    <header
      data-theme={isHome ? "dark" : undefined}
      className="absolute inset-x-0 top-0 z-30 transition-colors duration-500"
    >
      <div className="container-site flex h-20 items-center justify-between gap-2 md:h-24">
        <Link to="/" aria-label="Incodet home" className="inline-flex items-center rounded-md">
          <Logo tone={isHome ? "white" : "ink"} animated className="h-9 w-auto md:h-11" />
        </Link>
        <div className="flex items-center gap-2 sm:gap-3">
          {isHome && (
            <button
              type="button"
              role="switch"
              aria-checked={isDark}
              aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
              onClick={() => window.dispatchEvent(new CustomEvent("hero-mode-toggle"))}
              className={cn(
                "inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-white/30 bg-black/35 px-3 text-[13px] font-medium text-white backdrop-blur-md transition-colors duration-200 hover:bg-black/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white",
              )}
            >
              {isDark ? (
                <>
                  <Moon aria-hidden className="size-4 fill-white/80 text-white" />
                  <span className="hidden sm:inline">Dark</span>
                </>
              ) : (
                <>
                  <Sun aria-hidden className="size-4 fill-amber-300/90 text-amber-300" />
                  <span className="hidden sm:inline">Light</span>
                </>
              )}
            </button>
          )}
          <PillLink to="/booking" size="sm" variant={isHome ? "primary-inverted" : "primary"}>
            Book a Free Call
          </PillLink>
        </div>
      </div>
    </header>
  );
}

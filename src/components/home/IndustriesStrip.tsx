import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import { industryCards } from "@/content/industryCards";
import { Accent } from "@/components/site/Accent";
import { cn } from "@/lib/utils";

export function IndustriesStrip() {
  const [activeId, setActiveId] = useState<string>(industryCards[0]!.id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeCard = industryCards.find((c) => c.id === activeId) ?? industryCards[0]!;
  const ActiveIcon = activeCard.icon;

  const focusTabAt = (targetIndex: number) => {
    const target = industryCards[targetIndex];
    if (!target) return;
    setActiveId(target.id);
    tabRefs.current[targetIndex]?.focus();
  };

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      focusTabAt((index + 1) % industryCards.length);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      focusTabAt((index - 1 + industryCards.length) % industryCards.length);
    } else if (e.key === "Home") {
      e.preventDefault();
      focusTabAt(0);
    } else if (e.key === "End") {
      e.preventDefault();
      focusTabAt(industryCards.length - 1);
    }
  };

  return (
    <section
      aria-labelledby="industries-title"
      className="relative z-10 bg-bg-soft pt-12 pb-16 md:pt-16 md:pb-24"
    >
      <div className="container-site">
        <div className="mx-auto mb-10 max-w-3xl text-center md:mb-12">
          <span className="type-small font-semibold tracking-wider text-muted-foreground uppercase">
            Industries
          </span>
          <h2 id="industries-title" className="type-h2 mt-2 font-medium tracking-tight text-ink">
            Built for businesses <Accent>like yours</Accent>
          </h2>
          <p className="type-body mx-auto mt-3 max-w-[600px] text-muted-foreground">
            Booking websites and 24/7 AI voice calling agents built for US septic, plumbing,
            roofing, and HVAC companies.
          </p>
        </div>

        {/* Single accessible tablist for both mobile (1-column stack) and desktop (expanding row) */}
        <div
          role="tablist"
          aria-label="Industries expanding showcase"
          className="grid grid-cols-1 gap-2.5 md:flex md:flex-row md:gap-3"
        >
          {industryCards.map((card, idx) => {
            const isActive = activeCard.id === card.id;
            const Icon = card.icon;

            return (
              <button
                key={card.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={`industry-tab-${card.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`industry-panel-${card.id}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveId(card.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={cn(
                  "group relative flex min-h-12 cursor-pointer items-center justify-between gap-3 overflow-hidden rounded-[20px] px-4 py-3 text-left select-none",
                  "transition-[background-color,border-color,color,flex-grow,box-shadow] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none",
                  "focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:outline-none",
                  "md:min-h-[60px] md:min-w-0 md:rounded-[24px] md:px-5",
                  isActive
                    ? "bg-dark text-white shadow-md md:flex-[2.2]"
                    : "border border-border bg-background text-ink hover:bg-white md:flex-1",
                )}
              >
                <span className="flex min-w-0 items-center gap-3">
                  <span
                    className={cn(
                      "flex size-9 shrink-0 items-center justify-center rounded-full transition-colors duration-300",
                      isActive ? "bg-white text-ink" : "bg-bg-soft text-ink",
                    )}
                  >
                    <Icon aria-hidden className="size-4.5" strokeWidth={1.75} />
                  </span>
                  <span className="truncate text-[15px] font-semibold tracking-tight md:text-[16px]">
                    {card.name}
                  </span>
                </span>
                <ArrowRight
                  aria-hidden
                  className={cn(
                    "size-4 shrink-0 transition-transform duration-200",
                    isActive
                      ? "translate-x-0 text-white"
                      : "-translate-x-1 text-muted-foreground opacity-70 group-hover:translate-x-0",
                  )}
                />
              </button>
            );
          })}
        </div>

        {/* Active expanding showcase tabpanel (no nested interactive elements inside tabs) */}
        <div
          id={`industry-panel-${activeCard.id}`}
          role="tabpanel"
          aria-labelledby={`industry-tab-${activeCard.id}`}
          tabIndex={0}
          className="relative mt-4 overflow-hidden rounded-[24px] bg-dark shadow-lg focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:outline-none md:mt-5 md:h-[420px] md:rounded-[28px]"
        >
          <img
            src={activeCard.imgSrc}
            alt={activeCard.imgAlt}
            width={1408}
            height={768}
            loading="lazy"
            decoding="async"
            className="h-[240px] w-full object-cover object-center sm:h-[300px] md:absolute md:inset-0 md:h-full"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-black/15"
          />
          <div className="relative z-10 -mt-16 flex flex-col justify-end p-5 text-white sm:p-7 md:mt-0 md:h-full md:p-10">
            <div className="mb-4 flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-ink shadow-md">
              <ActiveIcon aria-hidden className="size-5.5 text-ink" strokeWidth={1.75} />
            </div>
            <h3 className="text-2xl font-bold tracking-tight text-white md:text-[32px] md:leading-tight">
              {activeCard.name}
            </h3>
            <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-white/90 md:text-[18px]">
              {activeCard.benefit}
            </p>
            <div className="mt-5">
              <Link
                to={activeCard.href}
                className="group/link inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[14px] font-semibold text-ink shadow-sm transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black focus-visible:outline-none"
              >
                See how it works
                <ArrowRight
                  aria-hidden
                  className="size-4 transition-transform duration-200 group-hover/link:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            to="/industries"
            className="group inline-flex min-h-11 items-center gap-1.5 px-2 type-small font-medium text-ink transition-colors hover:text-accent-from"
          >
            View all industries
            <ArrowRight
              aria-hidden
              className="size-4 transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}

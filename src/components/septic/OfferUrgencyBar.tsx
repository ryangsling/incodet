import { Clock } from "lucide-react";
import { SEPTIC_CONFIG, type OfferCountdown } from "@/config/septic";
import { cn } from "@/lib/utils";

const pad = (n: number) => String(n).padStart(2, "0");

export function OfferUrgencyBar({ expired, days, hours, minutes, seconds }: OfferCountdown) {
  return (
    <div
      role="region"
      aria-label="New Year Founding Offer"
      className={cn(
        "border-b border-hairline-dark bg-dark-card text-on-dark",
        expired && "border-border bg-bg-soft text-ink",
      )}
    >
      <div className="container-site flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 py-1.5 text-center text-[13px] leading-tight sm:gap-x-3 sm:py-2 sm:text-[14px]">
        {expired ? (
          <span className="font-medium text-body">Offer ended</span>
        ) : (
          <>
            <span className="font-medium text-on-dark">{SEPTIC_CONFIG.offerLabel}</span>
            <span aria-hidden className="text-on-dark-muted">
              ·
            </span>
            <span className="rounded-full bg-mint px-2.5 py-0.5 text-[12px] font-medium text-mint-ink tabular-nums">
              {SEPTIC_CONFIG.foundingSpotsLeft} of {SEPTIC_CONFIG.foundingSpotsTotal} spots left
            </span>
            <span aria-hidden className="hidden text-on-dark-muted sm:inline">
              ·
            </span>
            <span className="text-on-dark-muted">{SEPTIC_CONFIG.offerEndsLabel}</span>
            <span
              aria-live="off"
              suppressHydrationWarning
              className="inline-flex items-center gap-1.5 font-mono text-[13px] font-medium text-on-dark tabular-nums"
            >
              <Clock aria-hidden className="size-3.5 shrink-0 text-on-dark-muted" />
              <span suppressHydrationWarning>
                {days}d {pad(hours)}h {pad(minutes)}m {pad(seconds)}s
              </span>
            </span>
          </>
        )}
      </div>
    </div>
  );
}

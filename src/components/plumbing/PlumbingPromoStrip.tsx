import { PLUMBING_CONFIG } from "@/config/plumbing";

export function PlumbingPromoStrip() {
  return (
    <a
      href="#pricing"
      className="block border-b border-hairline-dark bg-dark-card text-on-dark transition-colors hover:bg-dark"
    >
      <div className="container-site flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 py-1.5 text-center text-[13px] leading-tight sm:gap-x-3 sm:py-2 sm:text-[14px]">
        <span className="rounded-full bg-mint px-2.5 py-0.5 text-[12px] font-medium text-mint-ink">
          {PLUMBING_CONFIG.promoPill}
        </span>
        <span className="font-medium text-on-dark">{PLUMBING_CONFIG.promoMiddle}</span>
        <span aria-hidden className="hidden text-on-dark-muted sm:inline">
          ·
        </span>
        <span className="text-on-dark-muted">{PLUMBING_CONFIG.promoEnd}</span>
      </div>
    </a>
  );
}

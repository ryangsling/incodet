import { SEPTIC_CONFIG, firstClients } from "@/config/septic";

export function OfferUrgencyBar() {
  return (
    <div className="border-b border-hairline-dark bg-dark-card text-on-dark">
      <a
        href="#pricing"
        className="container-site flex flex-wrap items-center justify-center gap-x-3 gap-y-1 py-2 text-center text-[13px] leading-tight sm:text-[14px]"
      >
        <span className="rounded-full bg-mint px-2.5 py-0.5 font-medium text-mint-ink">
          {firstClients}
        </span>
        <span>
          ${SEPTIC_CONFIG.websiteFounding} website · Wyatt ${SEPTIC_CONFIG.agentFoundingMonthly}/mo
        </span>
        <span className="text-on-dark-muted">Get one month of Wyatt free with a website</span>
      </a>
    </div>
  );
}

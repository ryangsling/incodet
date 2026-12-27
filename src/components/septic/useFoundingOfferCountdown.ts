import { useEffect, useState } from "react";
import { SEPTIC_CONFIG, getOfferCountdown, type OfferCountdown } from "@/config/septic";

/**
 * Live countdown hook targeting Jan 1, 2027 00:00 US Central.
 * Computes real time immediately on initial render (never "--") and updates every second.
 */
export function useFoundingOfferCountdown(): OfferCountdown {
  const [countdown, setCountdown] = useState<OfferCountdown>(() =>
    getOfferCountdown(Date.now(), SEPTIC_CONFIG.offerEndsIso),
  );

  useEffect(() => {
    const tick = () => setCountdown(getOfferCountdown(Date.now(), SEPTIC_CONFIG.offerEndsIso));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return countdown;
}

import {
  AlertTriangle,
  CalendarCheck2,
  CheckCircle2,
  Clock,
  MapPin,
  PhoneIncoming,
  Send,
} from "lucide-react";
import ownerPhoneImg from "@/assets/images/septic_owner_phone_clean_1798375639141.jpg";
import { Card, Reveal } from "@/components/site/primitives";
import { septicOwnerSample } from "@/config/septic";

/**
 * Owner View showcase for /septic styled with Incodet's monochrome design system:
 * 1) Dark device mockup showing the incoming urgent backup alert
 * 2) Smiling confident owner photo in truck cab
 * 3) Structured call summary & calendar booking cards
 */
export function OwnerPhoneMockup() {
  return (
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,350px)_minmax(0,1fr)] lg:gap-10">
      {/* Phone Mockup */}
      <Reveal>
        <div className="mx-auto w-full max-w-[340px] rounded-[36px] border-[7px] border-dark bg-dark p-2 shadow-pill">
          <div className="overflow-hidden rounded-[28px] bg-dark-card text-on-dark">
            {/* Phone status bar */}
            <div className="flex items-center justify-between px-5 pt-3.5 pb-2 text-[12px] font-medium text-on-dark-muted tabular-nums">
              <span>2:14 AM</span>
              <span className="h-4 w-20 rounded-full bg-dark" aria-hidden />
              <span>LTE</span>
            </div>

            {/* Lock screen time */}
            <div className="px-5 pt-3 pb-5 text-center">
              <p className="type-small text-on-dark-muted">Thursday</p>
              <p className="mt-1 text-[44px] leading-none font-medium tracking-tight text-on-dark tabular-nums">
                2:14
              </p>
            </div>

            {/* Incoming owner alert notification */}
            <div className="mx-3 mb-4 rounded-card-sm border border-border bg-background p-4 text-ink shadow-soft">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[12px] font-medium tracking-[0.06em] text-live uppercase">
                  <AlertTriangle aria-hidden className="size-3.5 shrink-0" />
                  {septicOwnerSample.urgency}
                </span>
                <span className="text-[12px] text-muted-foreground">now</span>
              </div>
              <p className="mt-2 text-[15px] leading-[1.45] font-medium text-ink">
                {septicOwnerSample.alertLine}
              </p>
              <div className="mt-3 flex items-center justify-between border-t border-border pt-2.5 text-[12px] text-muted-foreground">
                <span className="inline-flex items-center gap-1">
                  <Send aria-hidden className="size-3" />
                  Telegram + Email
                </span>
                <span>Wyatt Alert</span>
              </div>
            </div>

            {/* Secondary transfer notice */}
            <div className="mx-3 mb-5 rounded-card-sm border border-hairline-dark bg-dark px-4 py-3 text-[13px] text-on-dark-muted">
              <p className="font-medium text-on-dark">On-call transfer attempted</p>
              <p className="mt-0.5">
                No pickup after 20s — full details pushed to your phone right away.
              </p>
            </div>

            {/* Home indicator */}
            <div className="flex justify-center pb-2.5">
              <span className="h-1 w-28 rounded-full bg-on-dark/25" aria-hidden />
            </div>
          </div>
        </div>
      </Reveal>

      {/* Right Column: Happy Owner Photo + Call Summary + Booking Card */}
      <div className="grid gap-5">
        <Reveal delay={60}>
          <div className="overflow-hidden rounded-card border border-border bg-background shadow-soft">
            <img
              src={ownerPhoneImg}
              alt="Smiling US septic service owner inside truck cab holding his phone"
              width={1200}
              height={900}
              loading="lazy"
              decoding="async"
              className="aspect-[16/9] w-full origin-top-right scale-[1.18] object-cover object-[78%_28%]"
            />
          </div>
        </Reveal>

        <div className="grid gap-5 xl:grid-cols-2">
          <Reveal delay={100}>
            <Card size="sm" className="h-full">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-bg-soft text-ink">
                    <PhoneIncoming aria-hidden className="size-4" strokeWidth={1.75} />
                  </span>
                  <div>
                    <h3 className="text-[18px] leading-tight font-medium text-ink">Call summary</h3>
                    <p className="text-[13px] text-muted-foreground">{septicOwnerSample.channel}</p>
                  </div>
                </div>
                <span className="rounded-full bg-bg-soft px-2.5 py-0.5 text-[12px] font-medium text-live">
                  Urgent
                </span>
              </div>

              <dl className="mt-4 space-y-3 text-[15px]">
                <div>
                  <dt className="text-[12px] text-muted-foreground">Caller</dt>
                  <dd className="font-medium text-ink">
                    {septicOwnerSample.callerName} ·{" "}
                    <span className="tabular-nums text-body">{septicOwnerSample.callerPhone}</span>
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] text-muted-foreground">Address</dt>
                  <dd className="flex items-center gap-1.5 font-medium text-ink">
                    <MapPin aria-hidden className="size-3.5 shrink-0 text-muted-foreground" />
                    <span>{septicOwnerSample.address}</span>
                  </dd>
                </div>
              </dl>

              <ul className="mt-4 space-y-2 border-t border-border pt-3 text-[14px] text-ink">
                {septicOwnerSample.summaryPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <CheckCircle2 aria-hidden className="mt-0.5 size-4 shrink-0 text-mint-ink" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>

          <Reveal delay={140}>
            <Card size="sm" className="flex h-full flex-col">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-mint text-mint-ink">
                    <CalendarCheck2 aria-hidden className="size-4" strokeWidth={1.75} />
                  </span>
                  <div>
                    <h3 className="text-[18px] leading-tight font-medium text-ink">
                      Booking request
                    </h3>
                    <p className="text-[13px] text-muted-foreground">
                      {septicOwnerSample.bookingType}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 space-y-3 rounded-card-sm border border-border bg-bg-soft p-4 text-[15px]">
                <div className="flex items-center gap-2 font-medium text-ink">
                  <Clock aria-hidden className="size-4 shrink-0 text-muted-foreground" />
                  <span>{septicOwnerSample.bookingDate}</span>
                </div>
                <div className="flex items-center gap-2 text-body">
                  <MapPin aria-hidden className="size-4 shrink-0 text-muted-foreground" />
                  <span>Boerne, TX · ZIP 78006</span>
                </div>
                <p className="pt-1">
                  <span className="inline-flex rounded-full bg-mint px-2.5 py-0.5 text-[12px] font-medium text-mint-ink">
                    {septicOwnerSample.bookingStatus}
                  </span>
                </p>
              </div>

              <p className="mt-auto pt-4 text-[13px] text-muted-foreground">
                Sample alert using fictional caller details.
              </p>
            </Card>
          </Reveal>
        </div>
      </div>
    </div>
  );
}

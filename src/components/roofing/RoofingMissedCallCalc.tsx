import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { Card } from "@/components/site/primitives";
import { ROOFING_CONFIG, calculateRoofingMissedLoss, formatUsdWhole } from "@/config/roofing";

export function RoofingMissedCallCalc() {
  const [missedCallsInput, setMissedCallsInput] = useState(
    String(ROOFING_CONFIG.defaultMissedCalls),
  );
  const [avgJobInput, setAvgJobInput] = useState(String(ROOFING_CONFIG.defaultAvgJob));
  const [closeRatePct, setCloseRatePct] = useState<number>(ROOFING_CONFIG.defaultCloseRatePct);

  const parsedCalls = missedCallsInput.trim() === "" ? 0 : Number(missedCallsInput);
  const safeCalls = Number.isFinite(parsedCalls)
    ? Math.min(50, Math.max(0, Math.floor(parsedCalls)))
    : 0;

  const parsedJob = avgJobInput.trim() === "" ? 0 : Number(avgJobInput);
  const safeJob = Number.isFinite(parsedJob) ? Math.max(0, parsedJob) : 0;

  const monthlyLoss = calculateRoofingMissedLoss(safeCalls, safeJob, closeRatePct);

  const stepCalls = (delta: number) => {
    const next = Math.min(50, Math.max(0, safeCalls + delta));
    setMissedCallsInput(String(next));
  };

  return (
    <Card size="sm" className="mt-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="roofing-missed-calls"
            className="block type-small font-medium text-muted-foreground"
          >
            Missed estimate calls a month
          </label>
          <div className="mt-2 flex items-center gap-2">
            <button
              type="button"
              onClick={() => stepCalls(-1)}
              disabled={safeCalls <= 0}
              aria-label="Decrease missed estimate calls a month"
              className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border bg-bg-soft text-ink transition-colors hover:bg-border disabled:opacity-40"
            >
              <Minus aria-hidden className="size-4" />
            </button>
            <input
              id="roofing-missed-calls"
              type="number"
              inputMode="numeric"
              min={0}
              max={50}
              step={1}
              value={missedCallsInput}
              onChange={(e) => {
                const raw = e.target.value;
                if (raw === "") {
                  setMissedCallsInput("");
                  return;
                }
                const n = Number(raw);
                if (!Number.isFinite(n)) return;
                setMissedCallsInput(String(Math.min(50, Math.max(0, Math.floor(n)))));
              }}
              className="h-11 w-full min-w-0 rounded-card-sm border border-border bg-background px-3 text-center text-[18px] font-medium text-ink tabular-nums focus:ring-2 focus:ring-ink focus:outline-none"
            />
            <button
              type="button"
              onClick={() => stepCalls(1)}
              disabled={safeCalls >= 50}
              aria-label="Increase missed estimate calls a month"
              className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border bg-bg-soft text-ink transition-colors hover:bg-border disabled:opacity-40"
            >
              <Plus aria-hidden className="size-4" />
            </button>
          </div>
        </div>

        <div>
          <label
            htmlFor="roofing-average-job"
            className="block type-small font-medium text-muted-foreground"
          >
            Average job
          </label>
          <div className="relative mt-2 flex items-center">
            <span
              aria-hidden
              className="pointer-events-none absolute left-3.5 text-[17px] font-medium text-muted-foreground"
            >
              $
            </span>
            <input
              id="roofing-average-job"
              type="number"
              inputMode="decimal"
              min={0}
              step={100}
              value={avgJobInput}
              onChange={(e) => {
                const raw = e.target.value;
                if (raw === "") {
                  setAvgJobInput("");
                  return;
                }
                const n = Number(raw);
                if (!Number.isFinite(n)) return;
                setAvgJobInput(n < 0 ? "0" : raw);
              }}
              className="h-11 w-full min-w-0 rounded-card-sm border border-border bg-background pr-3 pl-8 text-[18px] font-medium text-ink tabular-nums focus:ring-2 focus:ring-ink focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div className="mt-5">
        <div className="flex items-baseline justify-between gap-3">
          <label
            htmlFor="roofing-close-rate"
            className="type-small font-medium text-muted-foreground"
          >
            Your close rate
          </label>
          <span className="text-[16px] font-medium text-ink tabular-nums">{closeRatePct}%</span>
        </div>
        <input
          id="roofing-close-rate"
          type="range"
          min={5}
          max={100}
          step={5}
          value={closeRatePct}
          onChange={(e) => {
            const n = Number(e.target.value);
            if (!Number.isFinite(n)) return;
            setCloseRatePct(Math.min(100, Math.max(5, n)));
          }}
          className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-full bg-bg-soft accent-[#2563EB]"
        />
        <p className="mt-1.5 text-[12px] text-muted-foreground">Set this to your own close rate.</p>
      </div>

      <div className="mt-5 border-t border-border pt-4">
        <p className="text-[17px] font-medium text-ink tabular-nums">
          Up to{" "}
          <span className="text-[22px] font-medium text-[#2563EB]">
            {formatUsdWhole(monthlyLoss)}
          </span>{" "}
          a month going to a competitor
        </p>
      </div>
    </Card>
  );
}

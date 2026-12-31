import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { Card } from "@/components/site/primitives";
import { PLUMBING_CONFIG, calculateMissedCallLoss, formatUsdWhole } from "@/config/plumbing";

export function PlumbingMissedCallCalc() {
  const [missedCallsInput, setMissedCallsInput] = useState(
    String(PLUMBING_CONFIG.defaultMissedCalls),
  );
  const [avgJobInput, setAvgJobInput] = useState(String(PLUMBING_CONFIG.defaultAvgJob));

  const parsedCalls = missedCallsInput.trim() === "" ? 0 : Number(missedCallsInput);
  const safeCalls = Number.isFinite(parsedCalls)
    ? Math.min(30, Math.max(0, Math.floor(parsedCalls)))
    : 0;

  const parsedJob = avgJobInput.trim() === "" ? 0 : Number(avgJobInput);
  const safeJob = Number.isFinite(parsedJob) ? Math.max(0, parsedJob) : 0;

  const monthlyLoss = calculateMissedCallLoss(safeCalls, safeJob);

  const stepCalls = (delta: number) => {
    const next = Math.min(30, Math.max(0, safeCalls + delta));
    setMissedCallsInput(String(next));
  };

  return (
    <Card size="sm" className="mt-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="plumbing-missed-calls"
            className="block type-small font-medium text-muted-foreground"
          >
            Missed calls a week
          </label>
          <div className="mt-2 flex items-center gap-2">
            <button
              type="button"
              onClick={() => stepCalls(-1)}
              disabled={safeCalls <= 0}
              aria-label="Decrease missed calls a week"
              className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border bg-bg-soft text-ink transition-colors hover:bg-border disabled:opacity-40"
            >
              <Minus aria-hidden className="size-4" />
            </button>
            <input
              id="plumbing-missed-calls"
              type="number"
              inputMode="numeric"
              min={0}
              max={30}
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
                setMissedCallsInput(String(Math.min(30, Math.max(0, Math.floor(n)))));
              }}
              className="h-11 w-full min-w-0 rounded-card-sm border border-border bg-background px-3 text-center text-[18px] font-medium text-ink tabular-nums focus:ring-2 focus:ring-ink focus:outline-none"
            />
            <button
              type="button"
              onClick={() => stepCalls(1)}
              disabled={safeCalls >= 30}
              aria-label="Increase missed calls a week"
              className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border bg-bg-soft text-ink transition-colors hover:bg-border disabled:opacity-40"
            >
              <Plus aria-hidden className="size-4" />
            </button>
          </div>
        </div>

        <div>
          <label
            htmlFor="plumbing-average-job"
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
              id="plumbing-average-job"
              type="number"
              inputMode="decimal"
              min={0}
              step={10}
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

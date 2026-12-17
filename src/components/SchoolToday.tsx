"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useClock } from "@/lib/useClock";
import { daysBetween, fmt, fmtRange, nextKennismaking, nextOff, nowInLaren, schoolStatus } from "@/lib/dates";

type State = ReturnType<typeof build>;

function build(now: Date) {
  const { iso } = nowInLaren(now);
  const status = schoolStatus(now);
  const off = nextOff(iso);
  const kenn = nextKennismaking(iso);
  return { iso, status, off, kenn };
}

/** Live card: is school open now, next day off, next kennismakingsochtend. Rendered on the client only (it depends on the clock). */
export function SchoolToday() {
  const clock = useClock();
  const s: State | null = useMemo(() => (clock === null ? null : build(new Date(clock))), [clock]);

  return (
    <div className="rounded-[16px] bg-white p-2 shadow-[0_1px_0_var(--color-line),0_16px_48px_-24px_rgba(29,31,74,0.35)]">
      <div className="rounded-[8px] bg-mist p-4" aria-live="polite">
        <p className="flex items-center gap-2 font-semibold">
          <span
            aria-hidden
            className={`inline-block size-2 rounded-full ${s ? (s.status.open ? "bg-open" : "bg-closed") : "bg-line"}`}
          />
          {s ? s.status.title : "Vandaag op school"}
        </p>
        <p className="mt-1 min-h-[1.55em] text-muted">{s?.status.detail}</p>
      </div>
      <dl className="grid gap-4 p-4">
        <div>
          <dt className="text-sm text-muted">Eerstvolgende vrije dag</dt>
          <dd className="mt-1 min-h-[1.55em]">
            {s?.off && (
              <>
                <span className="font-semibold">{s.off.title}</span>, {fmtRange(s.off)}
                <span className="text-muted"> ({inDays(daysBetween(s.iso, s.off.start))})</span>
              </>
            )}
          </dd>
        </div>
        <div>
          <dt className="text-sm text-muted">Volgende kennismakingsochtend</dt>
          <dd className="mt-1 min-h-[1.55em]">
            {s?.kenn && (
              <Link href={`/kennismaken?datum=${s.kenn.date}`} className="link">
                {fmt(s.kenn.date, true)}, 9.00 tot 10.00 uur
              </Link>
            )}
          </dd>
        </div>
      </dl>
    </div>
  );
}

function inDays(n: number) {
  if (n <= 0) return "vandaag";
  if (n === 1) return "morgen";
  return `over ${n} dagen`;
}

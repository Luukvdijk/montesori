"use client";

import { useClock } from "@/lib/useClock";
import { daysOff } from "@/content";
import { downloadIcs, fmtRange, ics, nowInLaren } from "@/lib/dates";

const kindLabel = { vakantie: "Vakantie", studiedag: "Studiedag", vrij: "Vrij", middag: "Middag vrij" } as const;

export function HolidayList() {
  const clock = useClock();
  const today = clock === null ? null : nowInLaren(new Date(clock)).iso;
  const nextIdx = today ? daysOff.findIndex((o) => o.end >= today) : -1;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h3 className="text-xl">Vakanties en vrije dagen 2026-2027</h3>
        <button
          type="button"
          className="btn btn-ghost min-h-[40px] px-4 text-sm"
          onClick={() => downloadIcs("lms-vrije-dagen-2026-2027.ics", ics(daysOff.map((o) => ({ title: o.title, start: o.start, end: o.end }))))}
        >
          Alles in mijn agenda
        </button>
      </div>
      <ul className="mt-4 divide-y divide-line border-y border-line">
        {daysOff.map((o, i) => {
          const past = today ? o.end < today : false;
          const next = i === nextIdx;
          return (
            <li key={o.start + o.title} className={`flex items-center gap-4 py-3 ${past ? "text-muted/70" : ""}`}>
              <span className="w-[96px] shrink-0 text-sm text-muted">{kindLabel[o.kind]}</span>
              <span className="flex-1">
                <span className={o.kind === "vakantie" ? "font-semibold" : ""}>{o.title}</span>
                <span className="block text-sm text-muted md:inline md:text-base">
                  <span className="hidden md:inline">, </span>
                  {fmtRange(o)}
                </span>
              </span>
              {next && <span className="rounded-full bg-heath-100 px-2 py-1 text-sm font-semibold text-heath">Eerstvolgende</span>}
              {!past && (
                <button
                  type="button"
                  className="link shrink-0 text-sm"
                  aria-label={`${o.title} toevoegen aan agenda`}
                  onClick={() => downloadIcs(`lms-${o.start}.ics`, ics([{ title: o.title, start: o.start, end: o.end }]))}
                >
                  Agenda
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

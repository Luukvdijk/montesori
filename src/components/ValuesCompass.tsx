"use client";

import { useState } from "react";
import { values } from "@/content";

// The compass arrow from their logo, with the four core values on its points (as in their merkkompas).
const points = [
  { x: 160, y: 22, rot: 0 },
  { x: 298, y: 160, rot: 90 },
  { x: 160, y: 298, rot: 180 },
  { x: 22, y: 160, rot: 270 },
];

export function ValuesCompass() {
  const [active, setActive] = useState(0);
  const v = values[active];

  return (
    <div className="grid items-center gap-8 md:grid-cols-[minmax(0,320px)_1fr] md:gap-16">
      <div className="relative mx-auto aspect-square w-full max-w-[320px]">
        <svg viewBox="0 0 320 320" className="absolute inset-0 size-full" aria-hidden>
          <circle cx="160" cy="160" r="138" fill="none" stroke="var(--color-line)" />
          <circle cx="160" cy="160" r="96" fill="var(--color-sky)" />
          <g
            style={{ transform: `rotate(${points[active].rot}deg)`, transformOrigin: "160px 160px", transition: "transform 480ms var(--ease-out-soft)" }}
          >
            <path d="M160 52 L176 160 L160 150 L144 160 Z" fill="var(--color-blue)" />
            <path d="M160 268 L172 160 L160 170 L148 160 Z" fill="var(--color-navy)" opacity="0.25" />
          </g>
          <circle cx="160" cy="160" r="6" fill="var(--color-navy)" />
        </svg>
        {values.map((val, i) => (
          <button
            key={val.key}
            type="button"
            onClick={() => setActive(i)}
            aria-pressed={active === i}
            className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              active === i ? "bg-navy text-white" : "bg-white text-ink shadow-[inset_0_0_0_1px_var(--color-line)] hover:shadow-[inset_0_0_0_1px_var(--color-blue)]"
            }`}
            style={{ left: `${(points[i].x / 320) * 100}%`, top: `${(points[i].y / 320) * 100}%` }}
          >
            {val.name}
          </button>
        ))}
      </div>
      <div key={v.key} className="animate-[fade_240ms_var(--ease-out-soft)]">
        <h3 className="text-2xl">{v.line}</h3>
        <p className="mt-4 max-w-[52ch] text-lg text-muted">{v.text}</p>
      </div>
      <style>{`@keyframes fade { from { opacity: 0; transform: translateY(4px) } to { opacity: 1; transform: none } }`}</style>
    </div>
  );
}

"use client";

import { useSyncExternalStore } from "react";

// A minute-precise clock that is null on the server and during hydration,
// so date-dependent UI never mismatches the static HTML.
function subscribe(cb: () => void) {
  const t = setInterval(cb, 30_000);
  return () => clearInterval(t);
}
const minuteKey = () => Math.floor(Date.now() / 60_000);

/** Current minute (ms since epoch, rounded) on the client, null on the server. */
export function useClock(): number | null {
  const key = useSyncExternalStore(subscribe, minuteKey, () => null);
  return key === null ? null : key * 60_000;
}

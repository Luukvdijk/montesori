import { daysOff, kennismaking, type Off } from "@/content";

const MONTHS = ["januari", "februari", "maart", "april", "mei", "juni", "juli", "augustus", "september", "oktober", "november", "december"];
const DAYS = ["zondag", "maandag", "dinsdag", "woensdag", "donderdag", "vrijdag", "zaterdag"];

/** Today's date in Laren as YYYY-MM-DD, plus weekday and minutes since midnight. */
export function nowInLaren(d = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Amsterdam",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    weekday: "short",
  }).formatToParts(d);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const iso = `${get("year")}-${get("month")}-${get("day")}`;
  const dow = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  const minutes = (Number(get("hour")) % 24) * 60 + Number(get("minute"));
  return { iso, dow, minutes };
}

export function parse(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

export function fmt(iso: string, withDay = false) {
  const d = parse(iso);
  const base = `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`;
  return withDay ? `${DAYS[d.getUTCDay()]} ${base}` : base;
}

export function fmtRange(o: Off) {
  if (o.start === o.end) return fmt(o.start, true);
  return `${fmt(o.start)} tot en met ${fmt(o.end)}`;
}

export function daysBetween(a: string, b: string) {
  return Math.round((parse(b).getTime() - parse(a).getTime()) / 86400000);
}

export function addDays(iso: string, n: number) {
  const d = parse(iso);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

export function currentOff(today: string) {
  return daysOff.find((o) => o.kind !== "middag" && o.start <= today && today <= o.end);
}

export function nextOff(today: string) {
  return daysOff.find((o) => o.start > today);
}

export function nextKennismaking(today: string) {
  return kennismaking.find((k) => k.date >= today);
}

/** Today's school status in plain words. */
export function schoolStatus(d = new Date()) {
  const { iso, dow, minutes } = nowInLaren(d);
  const off = currentOff(iso);
  if (off) return { open: false, title: off.title, detail: `Tot en met ${fmt(off.end, true)}. We zien u daarna graag terug.` };
  if (dow === 0 || dow === 6) return { open: false, title: "Weekend", detail: "Maandag om 8.20 uur gaat de deur weer open." };
  const end = dow === 3 ? 12 * 60 + 30 : 14 * 60 + 45;
  const endLabel = dow === 3 ? "12.30" : "14.45";
  const half = daysOff.find((o) => o.kind === "middag" && o.start === iso);
  const realEnd = half ? 12 * 60 : end;
  const realLabel = half ? "12.00" : endLabel;
  if (minutes < 8 * 60 + 20) return { open: false, title: "Nog dicht", detail: `Om 8.20 uur gaat de deur open, lessen tot ${realLabel} uur.` };
  if (minutes >= realEnd) return { open: false, title: "School is uit", detail: half ? "Vandaag om 12.00 uur vrij." : `Vandaag was het tot ${realLabel} uur.` };
  return { open: true, title: "Nu op school", detail: `Vandaag tot ${realLabel} uur${dow === 5 && !half ? ", groep 1 en 2 tot 12.00 uur" : ""}.` };
}

/** A minimal .ics file for one or more all-day events. */
export function ics(events: { title: string; start: string; end: string; time?: [string, string] }[]) {
  const stamp = new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//LMS concept//NL", "CALSCALE:GREGORIAN"];
  events.forEach((e, i) => {
    lines.push("BEGIN:VEVENT", `UID:lms-${e.start}-${i}@montessorilaren.nl`, `DTSTAMP:${stamp}`);
    if (e.time) {
      const d = e.start.replace(/-/g, "");
      lines.push(`DTSTART;TZID=Europe/Amsterdam:${d}T${e.time[0]}00`, `DTEND;TZID=Europe/Amsterdam:${d}T${e.time[1]}00`);
    } else {
      lines.push(`DTSTART;VALUE=DATE:${e.start.replace(/-/g, "")}`, `DTEND;VALUE=DATE:${addDays(e.end, 1).replace(/-/g, "")}`);
    }
    lines.push(`SUMMARY:${e.title} (LMS)`, "END:VEVENT");
  });
  lines.push("END:VCALENDAR");
  return lines.join("\r\n");
}

export function downloadIcs(name: string, body: string) {
  const blob = new Blob([body], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  URL.revokeObjectURL(url);
}

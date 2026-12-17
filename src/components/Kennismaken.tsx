"use client";

import { useMemo, useRef, useState } from "react";
import { useClock } from "@/lib/useClock";
import { useSearchParams } from "next/navigation";
import { kennismaking } from "@/content";
import { downloadIcs, fmt, ics, nowInLaren, parse } from "@/lib/dates";

function addYears(iso: string, years: number, months = 0) {
  const d = parse(iso);
  d.setUTCFullYear(d.getUTCFullYear() + years);
  d.setUTCMonth(d.getUTCMonth() + months);
  return d.toISOString().slice(0, 10);
}

type Errors = Partial<Record<"ochtend" | "naam" | "email" | "telefoon" | "geboortedatum", string>>;

export function Kennismaken() {
  const params = useSearchParams();
  const clock = useClock();
  const today = clock === null ? "2026-12-17" : nowInLaren(new Date(clock)).iso;
  const upcoming = kennismaking.filter((k) => k.date >= today);

  const [ochtend, setOchtend] = useState(params.get("datum") ?? "");
  const [geboorte, setGeboorteRaw] = useState("");
  const [plaatsing, setPlaatsing] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState<null | { date: string; naam: string }>(null);
  const formRef = useRef<HTMLFormElement>(null);

  // The planner: from a birth date to the key moments.
  const plan = useMemo(() => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(geboorte)) return null;
    const inschrijven = addYears(geboorte, 2, 6);
    const vier = addYears(geboorte, 4);
    const before = kennismaking.filter((k) => k.date >= today && k.date < vier);
    return { inschrijven, vier, before, canNow: inschrijven <= today, tooOld: vier < today };
  }, [geboorte, today]);

  // Changing the birth date also fills in the 4th birthday as the placement date.
  function setGeboorte(v: string) {
    setGeboorteRaw(v);
    if (/^\d{4}-\d{2}-\d{2}$/.test(v)) {
      const vier = addYears(v, 4);
      if (vier >= today) setPlaatsing(vier);
    }
  }

  function validate(name: keyof Errors, value: string): string | undefined {
    if (name === "ochtend" && !value) return "Kies een ochtend.";
    if (name === "naam" && value.trim().length < 2) return "Vul uw naam in.";
    if (name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Vul een geldig e-mailadres in.";
    if (name === "telefoon" && value.replace(/\D/g, "").length < 10) return "Vul een telefoonnummer van 10 cijfers in.";
    if (name === "geboortedatum" && !value) return "Vul de geboortedatum van uw kind in.";
    return undefined;
  }

  function onBlur(e: React.FocusEvent<HTMLInputElement>) {
    const name = e.target.name as keyof Errors;
    if (!(name in { naam: 1, email: 1, telefoon: 1, geboortedatum: 1 })) return;
    setErrors((er) => ({ ...er, [name]: validate(name, e.target.value) }));
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const next: Errors = {};
    (["ochtend", "naam", "email", "telefoon", "geboortedatum"] as const).forEach((n) => {
      const msg = validate(n, String(fd.get(n) ?? ""));
      if (msg) next[n] = msg;
    });
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      const el = formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`);
      el?.focus();
      el?.classList.remove("shake");
      void el?.offsetWidth;
      el?.classList.add("shake");
      return;
    }
    setSending(true);
    // Concept: nothing is sent. The real site would mail admin@ and send the parent a confirmation.
    setTimeout(() => {
      setSending(false);
      setDone({ date: String(fd.get("ochtend")), naam: String(fd.get("naam")) });
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 700);
  }

  if (done) {
    return (
      <div className="rounded-[16px] bg-heath-100 p-8">
        <h2 className="text-2xl">Tot {fmt(done.date, true)}!</h2>
        <p className="mt-4 max-w-[56ch] text-lg">
          Bedankt, {done.naam.split(" ")[0]}. U staat ingeschreven voor de kennismakingsochtend van 9.00 tot 10.00 uur. U krijgt een
          bevestiging per mail, met de route en waar u kunt parkeren.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() =>
              downloadIcs("kennismaken-lms.ics", ics([{ title: "Kennismakingsochtend", start: done.date, end: done.date, time: ["0900", "1000"] }]))
            }
          >
            Zet in mijn agenda
          </button>
          <button type="button" className="btn btn-ghost" onClick={() => setDone(null)}>
            Nog iemand aanmelden
          </button>
        </div>
        <p className="mt-8 text-sm text-muted">Dit is een concept: er is niets verstuurd.</p>
      </div>
    );
  }

  const err = (n: keyof Errors) =>
    errors[n] ? (
      <p id={`${n}-err`} className="mt-2 text-sm text-closed">
        {errors[n]}
      </p>
    ) : null;

  return (
    <div className="grid gap-16 lg:grid-cols-[1fr_360px]">
      <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-8">
        <fieldset>
          <legend className="font-serif text-xl font-semibold">1. Kies een ochtend</legend>
          <p className="mt-2 text-muted">Alle ochtenden zijn van 9.00 tot 10.00 uur, met een rondleiding langs de groepen.</p>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {upcoming.map((k) => (
              <label
                key={k.date}
                className={`flex cursor-pointer items-center gap-4 rounded-[8px] border p-4 transition-colors ${
                  ochtend === k.date ? "border-blue bg-sky" : "border-line hover:border-blue"
                }`}
              >
                <input
                  type="radio"
                  name="ochtend"
                  value={k.date}
                  checked={ochtend === k.date}
                  onChange={() => {
                    setOchtend(k.date);
                    setErrors((er) => ({ ...er, ochtend: undefined }));
                  }}
                  className="size-4 accent-[var(--color-blue)]"
                />
                <span>
                  <span className="block font-semibold first-letter:uppercase">{k.label}</span>
                  <span className="text-sm text-muted">{k.date.slice(0, 4)}, 9.00 uur</span>
                </span>
              </label>
            ))}
          </div>
          {err("ochtend")}
        </fieldset>

        <fieldset className="grid gap-4">
          <legend className="font-serif text-xl font-semibold">2. Over u en uw kind</legend>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Uw naam" name="naam" autoComplete="name" onBlur={onBlur} invalid={!!errors.naam} err={err("naam")} />
            <div>
              <label htmlFor="personen" className="block font-semibold">Met hoeveel personen komt u?</label>
              <select id="personen" name="personen" className="field mt-2">
                <option>1</option>
                <option>2</option>
              </select>
            </div>
            <Field label="E-mailadres" name="email" type="email" autoComplete="email" onBlur={onBlur} invalid={!!errors.email} err={err("email")} />
            <Field label="Telefoonnummer" name="telefoon" type="tel" autoComplete="tel" onBlur={onBlur} invalid={!!errors.telefoon} err={err("telefoon")} />
            <Field
              label="Geboortedatum van uw kind"
              name="geboortedatum"
              type="date"
              value={geboorte}
              onChange={(v) => setGeboorte(v)}
              onBlur={onBlur}
              invalid={!!errors.geboortedatum}
              err={err("geboortedatum")}
            />
            <Field label="Gewenste plaatsingsdatum" name="plaatsing" type="date" value={plaatsing} onChange={setPlaatsing} hint="Meestal de vierde verjaardag." />
          </div>
          <label className="flex items-start gap-4">
            <input type="checkbox" name="broerzus" className="mt-1 size-4 accent-[var(--color-blue)]" />
            <span>Er zit al een broer of zus op de LMS <span className="text-muted">(die krijgt voorrang bij plaatsing)</span></span>
          </label>
          <div>
            <label htmlFor="vraag" className="block font-semibold">Wilt u iets vragen of vertellen? <span className="font-normal text-muted">(niet verplicht)</span></label>
            <textarea id="vraag" name="vraag" rows={3} className="field mt-2" />
          </div>
        </fieldset>

        <div>
          <button type="submit" className="btn btn-primary" disabled={sending} aria-busy={sending}>
            {sending ? "Bezig met aanmelden" : "Aanmelden voor de kennismaking"}
          </button>
          <p className="mt-4 text-sm text-muted">
            Neem uw kind liever niet mee: er komen meerdere ouderparen tegelijk. Na de ochtend krijgt u het voorlopige aanmeldformulier.
          </p>
        </div>
      </form>

      <aside className="h-fit rounded-[16px] bg-mist p-8 lg:sticky lg:top-[104px]">
        <h2 className="text-xl">Wanneer kan mijn kind starten?</h2>
        <p className="mt-2 text-muted">Vul de geboortedatum in (links of hier) en zie direct de belangrijke momenten.</p>
        <label htmlFor="planner" className="mt-4 block font-semibold">Geboortedatum</label>
        <input id="planner" type="date" className="field mt-2" value={geboorte} onChange={(e) => setGeboorte(e.target.value)} />
        {plan && (
          <ol className="mt-8 grid gap-4 border-l-2 border-blue pl-4">
            <li>
              <span className="block text-sm text-muted">Kennismaken</span>
              {plan.before.length ? (
                <>Kies een ochtend vóór {fmt(plan.vier)} {plan.vier.slice(0, 4)}, bijvoorbeeld {plan.before.slice(0, 2).map((k) => fmt(k.date, true)).join(" of ")}.</>
              ) : (
                <>Er is geen ochtend meer vóór de vierde verjaardag. Bel ons gerust.</>
              )}
            </li>
            <li>
              <span className="block text-sm text-muted">Definitief inschrijven</span>
              {plan.canNow ? "Kan al" : <>Vanaf {fmt(plan.inschrijven)} {plan.inschrijven.slice(0, 4)}</>} (vanaf 2,5 jaar)
            </li>
            <li>
              <span className="block text-sm text-muted">Eerste schooldag</span>
              {plan.tooOld ? "Uw kind is al vier: lees hieronder over zij-instromers." : <>Rond {fmt(plan.vier)} {plan.vier.slice(0, 4)}, de vierde verjaardag</>}
            </li>
          </ol>
        )}
        <p className="mt-8 text-sm text-muted">
          We plaatsen op volgorde van aanmelding. Voorrang voor broertjes en zusjes en kinderen van teamleden.
        </p>
      </aside>
    </div>
  );
}

function Field(props: {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  value?: string;
  onChange?: (v: string) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  invalid?: boolean;
  err?: React.ReactNode;
  hint?: string;
}) {
  const controlled = props.value !== undefined;
  return (
    <div>
      <label htmlFor={props.name} className="block font-semibold">{props.label}</label>
      <input
        id={props.name}
        name={props.name}
        type={props.type ?? "text"}
        autoComplete={props.autoComplete}
        className="field mt-2"
        onBlur={props.onBlur}
        aria-invalid={props.invalid || undefined}
        aria-describedby={props.invalid ? `${props.name}-err` : undefined}
        {...(controlled ? { value: props.value, onChange: (e: React.ChangeEvent<HTMLInputElement>) => props.onChange?.(e.target.value) } : {})}
      />
      {props.hint && !props.invalid && <p className="mt-2 text-sm text-muted">{props.hint}</p>}
      {props.err}
    </div>
  );
}

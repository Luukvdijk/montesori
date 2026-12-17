"use client";

import { useState } from "react";
import { school } from "@/content";

const subjects = [
  { value: "algemeen", label: "Algemene vraag", to: school.email },
  { value: "aanmelden", label: "Aanmelden of zij-instromen", to: school.emailAdmin },
  { value: "werken", label: "Werken op de LMS", to: school.email },
  { value: "mr", label: "Medezeggenschapsraad", to: school.emailMr },
  { value: "ouderbijdrage", label: "Ouderbijdrage (SOM)", to: school.emailSom },
];

export function ContactForm() {
  const [subject, setSubject] = useState(subjects[0].value);
  const [errors, setErrors] = useState<Record<string, string | undefined>>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const to = subjects.find((s) => s.value === subject)!.to;

  function check(name: string, v: string) {
    if (name === "naam" && v.trim().length < 2) return "Vul uw naam in.";
    if (name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return "Vul een geldig e-mailadres in.";
    if (name === "bericht" && v.trim().length < 10) return "Schrijf iets meer, minimaal 10 tekens.";
  }

  function blur(e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setErrors((er) => ({ ...er, [e.target.name]: check(e.target.name, e.target.value) }));
  }

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const next = Object.fromEntries(["naam", "email", "bericht"].map((n) => [n, check(n, String(fd.get(n) ?? ""))]));
    setErrors(next);
    const first = Object.entries(next).find(([, v]) => v)?.[0];
    if (first) {
      e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSent(true);
    }, 700);
  }

  if (sent)
    return (
      <div className="rounded-[16px] bg-heath-100 p-8">
        <h2 className="text-2xl">Bedankt voor uw bericht</h2>
        <p className="mt-4">We reageren binnen twee schooldagen. Dit is een concept: er is niets verstuurd.</p>
      </div>
    );

  return (
    <form onSubmit={submit} noValidate className="grid gap-4">
      <div>
        <label htmlFor="onderwerp" className="block font-semibold">Waar gaat het over?</label>
        <select id="onderwerp" name="onderwerp" value={subject} onChange={(e) => setSubject(e.target.value)} className="field mt-2">
          {subjects.map((s) => (
            <option key={s.value} value={s.value}>{s.label}</option>
          ))}
        </select>
        <p className="mt-2 text-sm text-muted">Gaat naar {to}</p>
      </div>
      {(["naam", "email"] as const).map((n) => (
        <div key={n}>
          <label htmlFor={`c-${n}`} className="block font-semibold">{n === "naam" ? "Uw naam" : "E-mailadres"}</label>
          <input id={`c-${n}`} name={n} type={n === "email" ? "email" : "text"} className="field mt-2" onBlur={blur} aria-invalid={!!errors[n] || undefined} />
          {errors[n] && <p className="mt-2 text-sm text-closed">{errors[n]}</p>}
        </div>
      ))}
      <div>
        <label htmlFor="c-bericht" className="block font-semibold">Uw bericht</label>
        <textarea id="c-bericht" name="bericht" rows={5} className="field mt-2" onBlur={blur} aria-invalid={!!errors.bericht || undefined} />
        {errors.bericht && <p className="mt-2 text-sm text-closed">{errors.bericht}</p>}
      </div>
      <div>
        <button type="submit" className="btn btn-primary" disabled={sending} aria-busy={sending}>
          {sending ? "Versturen" : "Verstuur bericht"}
        </button>
      </div>
      <p className="text-sm text-muted">Uw kind ziek melden? Dat gaat via Social Schools, graag voor 8.30 uur.</p>
    </form>
  );
}

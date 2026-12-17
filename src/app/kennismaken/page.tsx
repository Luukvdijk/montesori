import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHead } from "@/components/PageHead";
import { Kennismaken } from "@/components/Kennismaken";
import { school } from "@/content";

export const metadata: Metadata = {
  title: "Kennismaken en aanmelden",
  description: "Plan online een kennismakingsochtend op de Larense Montessorischool en zie wanneer u uw kind kunt inschrijven.",
};

const steps = [
  { t: "Kennismakingsochtend", d: "Uitleg over de onderwijspraktijk en een rondleiding langs de groepen." },
  { t: "Voorlopige aanmelding", d: "Na de ochtend vult u het voorlopige aanmeldformulier in." },
  { t: "Definitief inschrijven", d: "Vanaf 2,5 jaar. We plaatsen op volgorde van aanmelding." },
  { t: "Eerste schooldag", d: "Rond de vierde verjaardag, in groep 1-2." },
];

export default function Page() {
  return (
    <>
      <PageHead
        title="Kom kennismaken"
        intro="De LMS is een populaire school. Hoe eerder u uw kind aanmeldt, hoe meer kans op een plek. Het begint met een kennismakingsochtend."
      />
      <section className="wrap py-16">
        <ol className="grid gap-4 md:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.t} className="border-t-2 border-blue pt-4">
              <span className="text-sm text-muted">Stap {i + 1}</span>
              <p className="mt-1 font-semibold">{s.t}</p>
              <p className="mt-1 text-muted">{s.d}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="wrap pb-16">
        <Suspense>
          <Kennismaken />
        </Suspense>
      </section>
      <section className="wrap grid gap-8 border-t border-line py-16 md:grid-cols-2">
        <div>
          <h2 className="text-2xl">Zij-instromers</h2>
          <p className="mt-4 text-muted">
            Voor oudere kinderen hangt plaatsing af van de ruimte en de zorgvraag in de groep. Groepen hebben gemiddeld 27 tot 30
            leerlingen. Is er plaats, dan volgen een intakeformulier, een dagje meedraaien, een gesprek met de intern begeleider en
            contact met de vorige school. Daarna besluiten we samen.
          </p>
        </div>
        <div>
          <h2 className="text-2xl">Liever eerst even bellen?</h2>
          <p className="mt-4 text-muted">
            Neem contact op met {school.director}, directeur, via <a className="link" href={school.phoneHref}>{school.phone}</a> of{" "}
            <a className="link" href={`mailto:${school.emailAdmin}`}>{school.emailAdmin}</a>.
          </p>
        </div>
      </section>
    </>
  );
}

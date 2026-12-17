import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { ContactForm } from "@/components/ContactForm";
import { school } from "@/content";

export const metadata: Metadata = {
  title: "Contact en route",
  description: "Adres, telefoon, e-mail en route naar de Larense Montessorischool, De Leemkuil 4 in Laren.",
};

export default function Page() {
  return (
    <>
      <PageHead title="Contact en route" />
      <section className="wrap grid gap-16 py-16 lg:grid-cols-[1fr_1.1fr]">
        <div className="grid content-start gap-8">
          <div>
            <h2 className="text-xl">Larense Montessorischool</h2>
            <p className="mt-2 text-lg">
              {school.street}
              <br />
              {school.postcode} {school.city}
            </p>
            <div className="mt-4 flex flex-wrap gap-4">
              <a href={school.phoneHref} className="btn btn-primary">Bel {school.phone}</a>
              <a href={school.routeHref} target="_blank" rel="noreferrer" className="btn btn-ghost">Plan uw route</a>
            </div>
          </div>
          <dl className="grid gap-4 border-y border-line py-4 sm:grid-cols-2">
            <div>
              <dt className="text-sm text-muted">Directeur</dt>
              <dd>{school.director}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Algemeen</dt>
              <dd><a className="link" href={`mailto:${school.email}`}>{school.email}</a></dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Aanmelden</dt>
              <dd><a className="link" href={`mailto:${school.emailAdmin}`}>{school.emailAdmin}</a></dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Bestuur</dt>
              <dd>{school.board}, 035 525 7578</dd>
            </div>
          </dl>
          <div>
            <h2 className="text-xl">Met de auto</h2>
            <p className="mt-2 text-muted">
              Rijd rond de school in één richting: vanaf de Wally Moesweg via de Paviljoensweg de Leemkuil op, richting de Leemzeulder.
              Kom bij voorkeur lopend of op de fiets.
            </p>
          </div>
          <iframe
            title="Kaart met de ligging van de Larense Montessorischool"
            src={school.mapEmbed}
            className="aspect-[4/3] w-full rounded-[16px] border border-line"
            loading="lazy"
          />
        </div>
        <div className="rounded-[16px] bg-mist p-8">
          <h2 className="text-2xl">Stuur ons een bericht</h2>
          <p className="mt-2 text-muted">Uw bericht komt direct bij de juiste persoon terecht.</p>
          <div className="mt-8">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}

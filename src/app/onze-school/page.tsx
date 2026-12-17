import type { Metadata } from "next";
import Image from "next/image";
import { PageHead } from "@/components/PageHead";
import { ValuesCompass } from "@/components/ValuesCompass";
import { mission, organisations, school, team, timeline } from "@/content";

export const metadata: Metadata = {
  title: "Onze school",
  description: "Visie, waarden, gebouw, geschiedenis sinds 1903 en het team van de Larense Montessorischool.",
};

export default function Page() {
  return (
    <>
      <PageHead
        title={mission}
        intro="Wij zetten het kind centraal in een veilige en vertrouwde leeromgeving. Met onze montessori-aanpak sluiten we aan bij wat ieder kind nodig heeft, en is er ruimte voor verwondering."
      />

      <section className="wrap grid gap-16 py-16 md:py-24 lg:grid-cols-2">
        <div>
          <h2 className="h-section">Een bevoorrechte plek</h2>
          <div className="mt-4 grid gap-4 text-lg text-muted">
            <p>
              De LMS zit in een gebouw met vier vleugels. De oudste is uit 1924 en sinds 2006 gemeentelijk monument. Er zijn tien
              lokalen en een speelzaal, en bijna elk lokaal heeft een eigen terras om buiten te werken.
            </p>
            <p>
              Tussen de twee oudste vleugels ligt De Kuil, ons vernieuwde openluchttheater. Daar is elk jaar het Zomerfeest: alle
              groepen spelen voor ouders, grootouders en oud-leerlingen, en iedereen zingt het Zomerfeestlied en het Montessorilied.
            </p>
            <p>
              Ouders doen volop mee: in de schooltuin, de bibliotheek, de kinderkeuken en bij projecten en excursies.
            </p>
          </div>
        </div>
        <Image
          src="/img/kamp.webp"
          alt="Kinderen spelen op het zand tijdens het schoolkamp"
          width={1025}
          height={800}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="aspect-[5/4] w-full rounded-[16px] object-cover"
        />
      </section>

      <section className="bg-sky/60 py-16 md:py-24">
        <div className="wrap">
          <h2 className="h-section">Onze waarden</h2>
          <div className="mt-8">
            <ValuesCompass />
          </div>
        </div>
      </section>

      <section className="wrap grid gap-16 py-16 md:py-24 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <h2 className="h-section">Ruim 120 jaar idealisme</h2>
          <Image
            src="/img/historie.webp"
            alt="Historische groepsfoto van leerlingen bij het schoolgebouw"
            width={484}
            height={350}
            className="mt-8 aspect-[484/350] w-full max-w-[484px] rounded-[16px] object-cover grayscale"
          />
        </div>
        <ol className="relative grid gap-8 border-l-2 border-line pl-8">
          {timeline.map((t) => (
            <li key={t.year} className="relative">
              <span aria-hidden className="absolute top-2 -left-[41px] size-4 rounded-full border-2 border-blue bg-white" />
              <p className="font-serif text-xl font-semibold text-navy">{t.year}</p>
              <p className="mt-1 text-muted">{t.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-t border-line py-16 md:py-24">
        <div className="wrap">
          <h2 className="h-section">Ons team</h2>
          <p className="mt-4 max-w-[56ch] text-lg text-muted">Twintig mensen die elke dag klaarstaan voor 210 kinderen.</p>
          <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
            {team.map((m) => (
              <li key={m.name}>
                <div className="rounded-[16px] bg-mist p-2">
                  <Image
                    src={`/img/team/${m.img}.webp`}
                    alt={m.name}
                    width={480}
                    height={720}
                    sizes="(min-width: 1024px) 220px, 45vw"
                    className="aspect-[4/5] w-full rounded-[8px] object-cover object-top"
                  />
                </div>
                <p className="mt-2 font-semibold">{m.name}</p>
                <p className="text-sm text-muted">{m.role}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap border-t border-line py-16 md:py-24">
        <h2 className="h-section">Samen met ouders</h2>
        <ul className="mt-8 grid gap-8 md:grid-cols-2">
          {organisations.map((o) => (
            <li key={o.name} className="border-t border-line pt-4">
              <h3 className="text-xl">{o.name}</h3>
              <p className="mt-2 text-muted">{o.text}</p>
              <p className="mt-2 text-sm">{o.contact}</p>
            </li>
          ))}
        </ul>
        <p className="mt-16 max-w-[64ch] text-muted">
          De LMS valt onder {school.boardFull} (werknaam {school.board}), met 22 scholen in de regio. De school heeft binnen die kaders
          een grote mate van eigen ruimte.
        </p>
      </section>
    </>
  );
}

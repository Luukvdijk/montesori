import Image from "next/image";
import Link from "next/link";
import { days, essence, facts, news, school } from "@/content";
import { SchoolToday } from "@/components/SchoolToday";
import { ValuesCompass } from "@/components/ValuesCompass";
import { fmt } from "@/lib/dates";

export default function Home() {
  const latest = news.slice(0, 3);
  return (
    <>
      {/* Hero: their own essence line, the entrance gate, and what parents need today. */}
      <section className="wrap grid items-center gap-8 pt-8 pb-16 md:pt-16 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <div>
          <h1 className="h-display text-navy">{essence}</h1>
          <p className="mt-8 max-w-[44ch] text-lg text-muted">
            Een moderne montessorischool aan De Leemkuil in Laren, sinds {school.founded}. Kinderen leren op hun eigen tempo
            en niveau, in een monumentaal gebouw met vier pleinen, een eigen openluchttheater en de heide om de hoek.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/kennismaken" className="btn btn-primary">Plan een kennismaking</Link>
            <Link href="/ouders" className="btn btn-ghost">Voor ouders</Link>
          </div>
        </div>
        <div className="relative">
          <Image
            src="/img/ingang.webp"
            alt="De poort van de Larense Montessorischool aan De Leemkuil, met hoge bomen"
            width={1024}
            height={768}
            priority
            sizes="(min-width: 1024px) 560px, 100vw"
            className="aspect-[4/3] w-full rounded-[16px] object-cover"
          />
          <div className="relative -mt-16 ml-auto w-[calc(100%-32px)] max-w-[400px] md:-mt-24 lg:absolute lg:-bottom-8 lg:-left-16 lg:mt-0 lg:w-[360px]">
            <SchoolToday />
          </div>
        </div>
      </section>

      {/* Key facts */}
      <section aria-label="De LMS in cijfers" className="border-y border-line bg-mist">
        <dl className="wrap grid grid-cols-2 gap-8 py-8 md:grid-cols-4 lg:pt-16">
          {facts.map((f) => (
            <div key={f.label}>
              <dt className="sr-only">{f.label}</dt>
              <dd>
                <span className="block font-serif text-3xl font-semibold text-navy">{f.value}</span>
                <span className="mt-1 block text-muted">{f.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* A day at the LMS */}
      <section className="wrap py-16 md:py-24">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <div>
            <h2 className="h-section">&ldquo;Leer het mij zelf te doen&rdquo;</h2>
            <p className="mt-4 max-w-[48ch] text-lg text-muted">
              We combineren het gedachtegoed van Maria Montessori met wat een basisschool vandaag moet bieden. Zo ziet dat er op een
              gewone schooldag uit.
            </p>
            <Image
              src="/img/kuil.webp"
              alt="Alle kinderen op de tribune van De Kuil, het openluchttheater van de school"
              width={1100}
              height={733}
              sizes="(min-width: 1024px) 480px, 100vw"
              className="mt-8 aspect-[3/2] w-full rounded-[16px] object-cover"
            />
            <p className="mt-2 text-sm text-muted">De Kuil, ons openluchttheater tussen de twee oudste vleugels.</p>
          </div>
          <ol className="grid content-start gap-0 divide-y divide-line border-y border-line">
            {days.map((d, i) => (
              <li key={d.title} className="grid grid-cols-[48px_1fr] gap-4 py-8">
                <span className="font-serif text-2xl text-blue">{i + 1}</span>
                <div>
                  <h3 className="text-xl">{d.title}</h3>
                  <p className="mt-2 text-muted">{d.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Values on the compass from their logo */}
      <section className="bg-sky/60 py-16 md:py-24">
        <div className="wrap">
          <h2 className="h-section max-w-[24ch]">Vier waarden wijzen ons de weg</h2>
          <p className="mt-4 max-w-[56ch] text-lg text-muted">Kies een richting op het kompas.</p>
          <div className="mt-8">
            <ValuesCompass />
          </div>
        </div>
      </section>

      {/* Satisfaction as proof, then news */}
      <section className="wrap py-16 md:py-24">
        <figure className="grid gap-8 rounded-[16px] bg-navy p-8 text-white md:grid-cols-[auto_1fr] md:items-center md:gap-16 md:p-16">
          <p className="font-serif text-5xl font-semibold">8,3</p>
          <figcaption>
            <p className="text-xl">Zo tevreden zijn onze leerlingen over hun school.</p>
            <p className="mt-2 text-white/70">
              Vergelijkbare scholen scoren gemiddeld 7,9. Bron: Scholen op de kaart, schooljaar 2025-2026.
            </p>
          </figcaption>
        </figure>

        <div className="mt-16 flex flex-wrap items-end justify-between gap-4">
          <h2 className="h-section">Laatste nieuws</h2>
          <Link href="/nieuws" className="link">Al het nieuws</Link>
        </div>
        <div className="mt-8 grid gap-8 md:grid-cols-[1.6fr_1fr] md:gap-16">
          <article>
            {latest[0].img && (
              <Image
                src={latest[0].img}
                alt="Kinderen van de LMS op de ijsbaan op De Brink"
                width={1600}
                height={739}
                sizes="(min-width: 768px) 60vw, 100vw"
                className="aspect-[2/1] w-full rounded-[16px] object-cover"
              />
            )}
            <p className="mt-4 text-sm text-muted">{fmt(latest[0].date, true)}</p>
            <h3 className="mt-1 text-2xl">{latest[0].title}</h3>
            <p className="mt-2 max-w-[60ch] text-muted">{latest[0].text}</p>
          </article>
          <div className="divide-y divide-line border-y border-line">
            {latest.slice(1).map((n) => (
              <article key={n.title} className="py-8">
                <p className="text-sm text-muted">{fmt(n.date, true)}</p>
                <h3 className="mt-1 text-xl">{n.title}</h3>
                <p className="mt-2 text-muted">{n.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Sign-up band */}
      <section className="wrap">
        <div className="grid gap-8 rounded-[16px] bg-heath-100 p-8 md:grid-cols-[1.4fr_1fr] md:items-center md:p-16">
          <div>
            <h2 className="h-section">Kom eens kijken</h2>
            <p className="mt-4 max-w-[48ch] text-lg">
              Vijf keer per jaar houden we een kennismakingsochtend met rondleiding langs de groepen. Kies online een ochtend en zie
              meteen wanneer u uw kind kunt inschrijven.
            </p>
          </div>
          <div className="flex flex-col gap-4 md:items-end">
            <Link href="/kennismaken" className="btn btn-primary">Kies een ochtend</Link>
            <a href={school.phoneHref} className="link">of bel {school.phone}</a>
          </div>
        </div>
      </section>
    </>
  );
}

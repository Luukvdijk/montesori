import Link from "next/link";
import { school } from "@/content";

export function Footer() {
  return (
    <footer className="mt-16 bg-navy text-white">
      <div className="wrap grid gap-8 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-serif text-2xl">Larense Montessorischool</p>
          <p className="mt-2 max-w-[42ch] text-white/75">
            Montessori basisschool in Laren sinds {school.founded}. Onderdeel van {school.board}.
          </p>
        </div>
        <div>
          <p className="font-semibold">Bezoekadres</p>
          <p className="mt-2 text-white/75">
            {school.street}
            <br />
            {school.postcode} {school.city}
          </p>
          <a href={school.routeHref} className="mt-2 inline-block underline underline-offset-4" target="_blank" rel="noreferrer">
            Plan uw route
          </a>
        </div>
        <div>
          <p className="font-semibold">Contact</p>
          <p className="mt-2 flex flex-col gap-1 text-white/75">
            <a href={school.phoneHref} className="hover:text-white">{school.phone}</a>
            <a href={`mailto:${school.email}`} className="hover:text-white">{school.email}</a>
            <Link href="/ouders#ziekmelden" className="hover:text-white">Kind ziek melden</Link>
          </p>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="wrap flex flex-col justify-between gap-2 py-4 text-sm text-white/60 md:flex-row">
          <p>Concept van Luuk van Dijk, oud-leerling. Geen officiële site van de school.</p>
          <p>
            <Link href="/ouders#documenten" className="hover:text-white">Privacy en protocollen</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

"use client";

import { useMemo, useState } from "react";
import { docs, faq } from "@/content";

const BASE = "https://www.montessorilaren.nl/uploads/6/1/0/1/6101167/";

function norm(s: string) {
  return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

/** One search box over the FAQ and all documents. */
export function ParentHelp() {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<number | null>(0);
  const words = norm(q).split(/\s+/).filter(Boolean);

  const hits = useMemo(
    () => faq.map((f, i) => ({ f, i })).filter(({ f }) => words.every((w) => norm(`${f.q} ${f.a} ${f.tags}`).includes(w))),
    [words],
  );
  const docHits = useMemo(() => docs.filter((d) => words.every((w) => norm(`${d.title} ${d.group}`).includes(w))), [words]);
  const groups = [...new Set(docHits.map((d) => d.group))];

  return (
    <div className="grid gap-16">
      <div>
        <label htmlFor="zoek" className="font-serif text-2xl font-semibold">Waar zoekt u naar?</label>
        <input
          id="zoek"
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Bijvoorbeeld: ziek, overblijven, ouderbijdrage, luizen"
          className="field mt-4 text-lg"
        />
        <p className="mt-2 text-sm text-muted" aria-live="polite">
          {q ? `${hits.length} vragen en ${docHits.length} documenten gevonden` : `${faq.length} veelgestelde vragen en ${docs.length} documenten`}
        </p>
      </div>

      <section aria-labelledby="faq-h">
        <h2 id="faq-h" className="text-2xl">Veelgestelde vragen</h2>
        <ul className="mt-4 divide-y divide-line border-y border-line">
          {hits.map(({ f, i }) => {
            const isOpen = open === i || words.length > 0;
            return (
              <li key={f.q} data-open={isOpen} id={i === 0 ? "ziekmelden" : undefined}>
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 py-4 text-left text-lg font-semibold"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(open === i ? null : i)}
                >
                  {f.q}
                  <span aria-hidden className={`text-blue transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`}>+</span>
                </button>
                <div className="acc-body">
                  <div>
                    <p className="max-w-[64ch] pb-4 text-muted">{f.a}</p>
                  </div>
                </div>
              </li>
            );
          })}
          {hits.length === 0 && <li className="py-4 text-muted">Geen vraag gevonden. Bel ons gerust op 035 538 3054.</li>}
        </ul>
      </section>

      <section id="documenten" aria-labelledby="doc-h" className="scroll-mt-[96px]">
        <h2 id="doc-h" className="text-2xl">Documenten en protocollen</h2>
        <div className="mt-4 grid gap-8 md:grid-cols-2">
          {groups.map((g) => (
            <div key={g}>
              <h3 className="font-sans text-base font-semibold text-muted">{g}</h3>
              <ul className="mt-2 divide-y divide-line border-y border-line">
                {docHits
                  .filter((d) => d.group === g)
                  .map((d) => (
                    <li key={d.file} className="flex items-center justify-between gap-4 py-3">
                      <a href={BASE + d.file} target="_blank" rel="noreferrer" className="link">
                        {d.title}
                      </a>
                      <span className="shrink-0 text-sm text-muted">
                        PDF
                        {d.outdated && <span className="ml-2 rounded-full bg-[#fbeceb] px-2 py-1 text-closed">verouderd</span>}
                      </span>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted">
          In het concept staan documenten die al lang niet zijn bijgewerkt gemarkeerd als verouderd, zodat ouders weten wat nog geldt.
        </p>
      </section>
    </div>
  );
}

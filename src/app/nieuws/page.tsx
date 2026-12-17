import type { Metadata } from "next";
import Image from "next/image";
import { PageHead } from "@/components/PageHead";
import { news } from "@/content";
import { fmt } from "@/lib/dates";

export const metadata: Metadata = {
  title: "Nieuws",
  description: "Wat er gebeurt op de Larense Montessorischool: feesten, ateliers, excursies en meer.",
};

export default function Page() {
  const years = [...new Set(news.map((n) => n.date.slice(0, 4)))];
  return (
    <>
      <PageHead title="Nieuws" intro="Schaatsen op De Brink, ateliers, kamp en het Zomerfeest: zo ziet een jaar op de LMS eruit." />
      <div className="wrap grid gap-16 py-16 lg:grid-cols-[160px_1fr]">
        <nav aria-label="Jaren" className="hidden lg:block">
          <ul className="sticky top-[104px] grid gap-2">
            {years.map((y) => (
              <li key={y}>
                <a href={`#j${y}`} className="link">{y}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="grid gap-16">
          {years.map((y) => (
            <section key={y} id={`j${y}`} className="scroll-mt-[96px]">
              <h2 className="text-2xl">{y}</h2>
              <div className="mt-4 divide-y divide-line border-y border-line">
                {news
                  .filter((n) => n.date.startsWith(y))
                  .map((n) => (
                    <article key={n.title + n.date} className="grid gap-4 py-8 md:grid-cols-[1fr_240px] md:gap-8">
                      <div>
                        <p className="text-sm text-muted">{fmt(n.date, true)}</p>
                        <h3 className="mt-1 text-xl">{n.title}</h3>
                        <p className="mt-2 max-w-[60ch] text-muted">{n.text}</p>
                      </div>
                      {n.img && (
                        <Image src={n.img} alt="" width={1600} height={739} sizes="240px" className="aspect-[3/2] w-full rounded-[16px] object-cover" />
                      )}
                    </article>
                  ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}

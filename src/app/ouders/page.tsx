import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { HolidayList } from "@/components/HolidayList";
import { ParentHelp } from "@/components/ParentHelp";
import { schoolTimes } from "@/content";

export const metadata: Metadata = {
  title: "Voor ouders",
  description: "Schooltijden, vakanties en studiedagen, ziekmelden, overblijven, ouderbijdrage en alle documenten van de LMS.",
};

export default function Page() {
  return (
    <>
      <PageHead title="Voor ouders" intro="Alles wat u in een gewone schoolweek nodig hebt, op één plek. Zet de vrije dagen meteen in uw eigen agenda." />
      <section className="wrap grid gap-16 py-16 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 className="text-xl">Schooltijden</h2>
          <table className="mt-4 w-full border-y border-line">
            <tbody className="divide-y divide-line">
              {schoolTimes.map((t) => (
                <tr key={t.day}>
                  <th scope="row" className="py-3 text-left font-normal">{t.day}</th>
                  <td className="py-3 text-right tabular-nums">
                    {t.time}
                    {t.note && <span className="block text-sm text-muted">{t.note}</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4 text-muted">De deur gaat iedere ochtend om 8.20 uur open.</p>
          <div className="mt-8 rounded-[16px] bg-heath-100 p-8">
            <h2 className="text-xl">Kind ziek?</h2>
            <p className="mt-2">Stuur voor 8.30 uur een bericht aan de leerkracht via de app of site van Social Schools.</p>
          </div>
        </div>
        <HolidayList />
      </section>
      <section className="border-t border-line bg-mist/60">
        <div className="wrap py-16">
          <ParentHelp />
        </div>
      </section>
    </>
  );
}

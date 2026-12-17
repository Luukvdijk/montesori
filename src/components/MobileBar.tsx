import Link from "next/link";
import { school } from "@/content";

export function MobileBar() {
  const item = "flex flex-1 flex-col items-center justify-center gap-1 py-2 text-sm font-semibold";
  return (
    <nav
      aria-label="Snelle acties"
      className="fixed inset-x-0 bottom-0 z-50 flex border-t border-line bg-white pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <a href={school.phoneHref} className={item}>
        <Glyph d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
        Bellen
      </a>
      <a href={school.routeHref} target="_blank" rel="noreferrer" className={item}>
        <Glyph d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11Zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5" />
        Route
      </a>
      <Link href="/kennismaken" className={`${item} text-blue`}>
        <Glyph d="M4 7h16M4 7v12h16V7M4 7l2-3h12l2 3M9 12h6" />
        Kennismaken
      </Link>
    </nav>
  );
}

function Glyph({ d }: { d: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={d} />
    </svg>
  );
}

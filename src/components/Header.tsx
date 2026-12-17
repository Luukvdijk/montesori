"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";

const nav = [
  { href: "/onze-school", label: "Onze school" },
  { href: "/ouders", label: "Voor ouders" },
  { href: "/nieuws", label: "Nieuws" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur">
      <div className="wrap flex h-[72px] items-center justify-between gap-4">
        <Link href="/" aria-label="Larense Montessorischool, naar de homepage" className="shrink-0">
          <Image src="/img/logo-lms.png" alt="Larense Montessori School" width={175} height={50} priority className="h-[44px] w-auto" />
        </Link>
        <nav aria-label="Hoofdmenu" className="hidden items-center gap-8 lg:flex">
          {nav.map((n) => {
            const active = path.startsWith(n.href);
            return (
              <Link
                key={n.href}
                href={n.href}
                data-text={n.label}
                aria-current={active ? "page" : undefined}
                className={`relative py-2 after:invisible after:block after:h-0 after:font-semibold after:content-[attr(data-text)] ${
                  active ? "font-semibold text-navy" : "text-muted hover:text-ink"
                }`}
              >
                {n.label}
              </Link>
            );
          })}
          <Link href="/kennismaken" className="btn btn-primary">
            Kom kennismaken
          </Link>
        </nav>
        <button
          type="button"
          className="btn btn-ghost min-h-[40px] px-4 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Sluiten" : "Menu"}
        </button>
      </div>
      <div id="mobile-menu" data-open={open} className="lg:hidden">
        <div className="acc-body">
          <div>
            <nav aria-label="Mobiel menu" className="wrap flex flex-col gap-2 pb-4">
              {nav.concat({ href: "/kennismaken", label: "Kom kennismaken" }).map((n) => (
                <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="rounded-[8px] px-2 py-3 text-lg hover:bg-mist">
                  {n.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}

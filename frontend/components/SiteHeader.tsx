"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { PHONE, PHONE_TEL, EMAIL } from "@/lib/content";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/solutions", label: "Solutions" },
  { href: "/services", label: "Services" },
  { href: "/why-us", label: "Why Us" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

function Mark() {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <svg width="38" height="38" viewBox="0 0 48 48" fill="none" aria-hidden>
        <circle cx="24" cy="24" r="20" stroke="#22d3ee" strokeWidth="3" />
        <path d="M24 8a16 16 0 0 0 0 32" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
        <path d="M24 14a10 10 0 0 0 0 20" stroke="#7dd3fc" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <span className="leading-none">
        <span className="block text-base font-extrabold tracking-wide text-white">
          AIR<span className="text-cyan-400">TECH</span>
        </span>
        <span className="block text-[8px] font-medium tracking-[0.3em] text-slate-400">
          SOLUTION SYSTEMS
        </span>
      </span>
    </Link>
  );
}

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  function isActive(href: string) {
    return href === "/" ? pathname === "/" : pathname.startsWith(href);
  }

  return (
    <header className="sticky top-0 z-50">
      <div className="border-b border-white/5 bg-[#0b2545]">
        <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between px-6">
          <Mark />

          <nav className="hidden items-center gap-7 text-sm font-medium lg:flex">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`transition ${isActive(l.href) ? "text-cyan-400" : "text-slate-300 hover:text-white"}`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-2.5 lg:flex">
            <a href={`tel:${PHONE_TEL}`} className="rounded-md bg-cyan-500 px-4 py-2 text-sm font-semibold text-[#06141f] transition hover:bg-cyan-400">
              Call Us
            </a>
            <a href={`mailto:${EMAIL}`} className="rounded-md border border-white/25 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-white hover:text-white">
              Email Us
            </a>
          </div>

          <button
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="text-2xl text-white lg:hidden"
          >
            {open ? "✕" : "☰"}
          </button>
        </div>

        <div className="bg-cyan-500 px-6 py-2 text-center text-[11px] font-bold uppercase tracking-[0.2em] text-[#06141f]">
          Aircon Installation • Service • Repair • Regas • Cold Rooms • Ventilation
        </div>
      </div>

      {open && (
        <div className="border-b border-white/10 bg-[#0b2545] px-6 py-3 lg:hidden">
          <nav className="flex flex-col">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`border-b border-white/10 py-3 font-medium last:border-0 ${isActive(l.href) ? "text-cyan-400" : "text-slate-200 hover:text-cyan-400"}`}
              >
                {l.label}
              </Link>
            ))}
            <a href={`tel:${PHONE_TEL}`} onClick={() => setOpen(false)} className="mt-3 rounded-md bg-cyan-500 py-3 text-center font-semibold text-[#06141f]">
              Call {PHONE}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

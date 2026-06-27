import Link from "next/link";
import { PHONE, PHONE_TEL, EMAIL } from "@/lib/content";

export default function Footer() {
  return (
    <footer>
      {/* CTA top */}
      <div className="bg-[#0b2545] px-6 py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 sm:flex-row">
          <div className="text-center sm:text-left">
            <h2 className="text-2xl font-extrabold text-white">Need cooling sorted?</h2>
            <p className="mt-1 text-slate-400">Give us a call or send a message — we&apos;ll take care of it.</p>
          </div>
          <a href={`tel:${PHONE_TEL}`} className="rounded-md bg-cyan-500 px-7 py-3.5 font-semibold text-[#06141f] transition hover:bg-cyan-400">
            Call {PHONE}
          </a>
        </div>
      </div>

      {/* Main */}
      <div className="bg-[#081a30] px-6 py-14 text-slate-400">
        <div className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <span className="block text-lg font-extrabold tracking-wide text-white">
              AIR<span className="text-cyan-400">TECH</span>
            </span>
            <span className="block text-[9px] font-medium tracking-[0.3em] text-slate-500">
              SOLUTION SYSTEMS
            </span>
            <p className="mt-4 max-w-xs text-sm">Air conditioning &amp; refrigeration experts. Perfect Climate. Perfect Life.</p>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Pages</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link href="/solutions" className="hover:text-white">Solutions</Link></li>
              <li><Link href="/services" className="hover:text-white">Services</Link></li>
              <li><Link href="/why-us" className="hover:text-white">Why Us</Link></li>
              <li><Link href="/gallery" className="hover:text-white">Gallery</Link></li>
              <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Services</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>Aircon Installation</li>
              <li>Service &amp; Repair</li>
              <li>Regas</li>
              <li>Cold Rooms</li>
              <li>Ventilation</li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Get in touch</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><a href={`tel:${PHONE_TEL}`} className="hover:text-white">☎ {PHONE}</a></li>
              <li><a href={`mailto:${EMAIL}`} className="break-all hover:text-white">✉ {EMAIL}</a></li>
              <li>Cape Town &amp; surrounding</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="bg-[#06141f] px-6 py-5 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} AirTech Solution Systems · All rights reserved
      </div>
    </footer>
  );
}

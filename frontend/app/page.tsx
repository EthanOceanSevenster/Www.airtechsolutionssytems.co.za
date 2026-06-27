import Image from "next/image";
import Link from "next/link";
import Gallery from "@/components/Gallery";
import { Advantages, SolutionsGrid, WhyGrid, CtaBanner } from "@/components/sections";
import { GALLERY, PHONE, PHONE_TEL } from "@/lib/content";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate flex min-h-[82vh] items-center overflow-hidden">
        <Image
          src="/work/hero-drilling.jpeg"
          alt="AirTech technician installing an air conditioner"
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover object-[75%_center]"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#06141f] via-[#06141f]/85 to-[#06141f]/30" />

        <div className="mx-auto w-full max-w-6xl px-6 py-20">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full border border-white/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-slate-300">
              Expert Cooling Solutions · Cape Town
            </span>
            <h1 className="mt-6 text-5xl font-extrabold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Perfect Climate.
              <br />
              <span className="text-cyan-400">Perfect Life.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
              Cool today, comfort everyday. Air conditioning &amp; refrigeration
              experts for homes and businesses across Cape Town &amp; surrounding.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="rounded-md bg-cyan-500 px-7 py-3.5 font-semibold text-[#06141f] transition hover:bg-cyan-400">
                Get a Free Quote
              </Link>
              <a href={`tel:${PHONE_TEL}`} className="rounded-md border border-white/30 px-7 py-3.5 font-semibold text-white transition hover:bg-white/10">
                ☎ {PHONE}
              </a>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-2 text-sm text-slate-400">
              <span>✓ 100% satisfaction guarantee</span>
              <span>✓ All major brands</span>
              <span>✓ Residential &amp; commercial</span>
            </div>
          </div>
        </div>
      </section>

      <Advantages />

      <SolutionsGrid gray />

      <WhyGrid />

      {/* Gallery preview */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 text-center">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-cyan-500">Our Work</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0b2545] sm:text-4xl">Recent installations &amp; jobs</h2>
            <p className="mx-auto mt-3 max-w-xl text-slate-500">A look at real AirTech work across Cape Town.</p>
          </div>
          <Gallery items={GALLERY.slice(0, 6)} />
          <div className="mt-10 text-center">
            <Link href="/gallery" className="inline-block rounded-md bg-[#0b2545] px-7 py-3.5 font-semibold text-white transition hover:bg-[#16365f]">
              View full gallery
            </Link>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}

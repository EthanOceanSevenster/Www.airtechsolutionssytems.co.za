import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/ui";
import { CtaBanner } from "@/components/sections";
import { SOLUTIONS, SECTORS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Residential, commercial and cold-room climate control solutions from AirTech Solution Systems in Cape Town.",
};

export default function SolutionsPage() {
  return (
    <>
      <PageHeader
        label="Our Solutions"
        title="Climate control, tailored to your space"
        subtitle="From a single home unit to full commercial and cold-room systems — AirTech has you covered."
      />

      {/* Alternating feature blocks */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto flex max-w-6xl flex-col gap-16">
          {SOLUTIONS.map((s, i) => (
            <div key={s.title} className="grid items-center gap-10 lg:grid-cols-2">
              <div className={`relative ${i % 2 === 1 ? "lg:order-last" : ""}`}>
                <div className="relative aspect-[16/11] overflow-hidden rounded-2xl border border-slate-200 shadow-lg">
                  <Image
                    src={s.img}
                    alt={s.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-cyan-500">
                  0{i + 1}
                </span>
                <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0b2545]">{s.title}</h2>
                <p className="mt-3 text-slate-600">{s.desc}</p>
                <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cyan-100 text-xs font-bold text-cyan-700">✓</span>
                      {p}
                    </li>
                  ))}
                </ul>
                <Link href="/contact" className="mt-7 inline-block rounded-md bg-[#0b2545] px-6 py-3 font-semibold text-white transition hover:bg-[#16365f]">
                  Get a quote
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Sectors */}
      <section className="bg-slate-50 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-cyan-500">Where We Work</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0b2545] sm:text-4xl">
              Commercial &amp; residential — we cover it all
            </h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {SECTORS.map((s) => (
              <div key={s} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
                <span className="text-cyan-500">❄</span>
                <span className="font-medium text-[#0b2545]">{s}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}

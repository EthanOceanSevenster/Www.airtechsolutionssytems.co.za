import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/ui";
import { WhyGrid, Advantages, CtaBanner } from "@/components/sections";

export const metadata: Metadata = {
  title: "Why Us",
  description:
    "Experienced technicians, all major brands, free honest quotes and a 100% satisfaction guarantee from AirTech Solution Systems.",
};

export default function WhyUsPage() {
  return (
    <>
      <PageHeader
        label="Why Choose AirTech"
        title="Quality you can feel, service you can trust"
        subtitle="We don't just install aircons — we provide comfort solutions that last."
      />

      {/* Story intro */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200 shadow-lg">
              <Image
                src="/work/outdoor-install.jpeg"
                alt="AirTech technician at work"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-5 right-6 rounded-xl bg-[#0b2545] px-6 py-4 text-white shadow-lg">
              <div className="text-2xl font-extrabold">100%</div>
              <div className="text-xs text-slate-300">Satisfaction guaranteed</div>
            </div>
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-cyan-500">Who we are</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0b2545]">
              Cape Town&apos;s cooling &amp; refrigeration specialists
            </h2>
            <p className="mt-4 text-slate-600">
              AirTech Solution Systems supplies, installs, services and repairs air
              conditioning and refrigeration for homes and businesses across Cape
              Town and surrounding areas — from a single home wall-split to full
              commercial systems, cold rooms and ventilation.
            </p>
            <p className="mt-4 text-slate-600">
              We work on all makes and models, give honest upfront quotes, and back
              every job with a commitment to workmanship that lasts. Cool today,
              comfort everyday.
            </p>
            <Link href="/contact" className="mt-7 inline-block rounded-md bg-[#0b2545] px-6 py-3 font-semibold text-white transition hover:bg-[#16365f]">
              Get a free quote
            </Link>
          </div>
        </div>
      </section>

      <WhyGrid />
      <Advantages />

      {/* Promise */}
      <section className="bg-slate-50 px-6 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-cyan-500">Our promise</span>
          <p className="mt-4 text-2xl font-bold leading-snug text-[#0b2545] sm:text-3xl">
            &ldquo;Quality you can feel. Service you can trust. We treat every home
            and business like our own.&rdquo;
          </p>
          <p className="mt-4 text-slate-500">— AirTech Solution Systems</p>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}

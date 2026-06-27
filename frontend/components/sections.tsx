import Image from "next/image";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import { Icon, SectionHeader } from "@/components/ui";
import {
  ADVANTAGES,
  SOLUTIONS,
  SERVICES,
  WHY,
  PROCESS,
  BRANDS,
  PHONE,
  PHONE_TEL,
  EMAIL,
  WHATSAPP,
} from "@/lib/content";

export function Advantages() {
  return (
    <section className="bg-white px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ADVANTAGES.map((a) => (
            <div key={a.title} className="rounded-xl border border-slate-200 bg-white p-7 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500 text-white">
                <Icon d={a.icon} />
              </div>
              <h3 className="mt-5 font-bold text-[#0b2545]">{a.title}</h3>
              <p className="mt-2 text-sm text-slate-500">{a.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SolutionsGrid({ gray = false }: { gray?: boolean }) {
  return (
    <section className={`px-6 py-20 ${gray ? "bg-slate-50" : "bg-white"}`}>
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          label="Our Solutions"
          title="Climate control, tailored to your space"
          subtitle="From a single home unit to full commercial and cold-room systems — we have you covered."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {SOLUTIONS.map((s) => (
            <article key={s.title} className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:shadow-lg">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image src={s.img} alt={s.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition duration-500 group-hover:scale-105" />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-[#0b2545]">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{s.desc}</p>
                <Link href="/contact" className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-cyan-600 transition-all hover:gap-2">
                  Get a quote <span aria-hidden>→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServicesGrid({ gray = false }: { gray?: boolean }) {
  return (
    <section className={`px-6 py-20 ${gray ? "bg-slate-50" : "bg-white"}`}>
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          label="Our Services"
          title="Everything to keep you cool"
          subtitle="We install, service, repair and supply air conditioning and refrigeration of every kind."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s) => (
            <div key={s.title} className="rounded-xl border border-slate-200 bg-white p-7 text-center transition hover:border-cyan-400 hover:shadow-md">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-600">
                <Icon d={s.icon} />
              </div>
              <h3 className="mt-4 text-sm font-bold text-[#0b2545]">{s.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-500">{s.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link href="/contact" className="inline-block rounded-md bg-[#0b2545] px-7 py-3.5 font-semibold text-white transition hover:bg-[#16365f]">
            Request a Service
          </Link>
        </div>
      </div>
    </section>
  );
}

export function Process({ gray = false }: { gray?: boolean }) {
  return (
    <section className={`px-6 py-20 ${gray ? "bg-slate-50" : "bg-white"}`}>
      <div className="mx-auto max-w-6xl">
        <SectionHeader label="How It Works" title="Cool comfort in four simple steps" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((p) => (
            <div key={p.step} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="text-3xl font-extrabold text-cyan-500/40">{p.step}</div>
              <h3 className="mt-3 font-bold text-[#0b2545]">{p.title}</h3>
              <p className="mt-2 text-sm text-slate-500">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Brands({ gray = false }: { gray?: boolean }) {
  return (
    <section className={`px-6 py-16 ${gray ? "bg-slate-50" : "bg-white"}`}>
      <div className="mx-auto max-w-6xl text-center">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-cyan-500">All major brands</p>
        <h2 className="mt-3 text-2xl font-extrabold text-[#0b2545] sm:text-3xl">
          We supply &amp; service the brands you trust
        </h2>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {BRANDS.map((b) => (
            <span key={b} className="rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-[#0b2545] shadow-sm">
              {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhyGrid() {
  return (
    <section className="bg-[#0b2545] px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeader label="Why Choose AirTech" title="Quality you can feel, service you can trust" dark />
        <div className="grid overflow-hidden rounded-xl border border-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {WHY.map((w) => (
            <div key={w.title} className="border border-white/10 p-8 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center text-cyan-400">
                <Icon d={w.icon} size={32} />
              </div>
              <h3 className="mt-4 font-bold text-white">{w.title}</h3>
              <p className="mt-2 text-sm text-slate-400">{w.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CtaBanner() {
  return (
    <section className="bg-[#06141f] px-6 py-16">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-extrabold text-white sm:text-4xl">Ready for perfect climate?</h2>
        <p className="mt-3 text-slate-400">Get a free, no-obligation quote today — homes and businesses welcome.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="rounded-md bg-emerald-500 px-7 py-3.5 font-semibold text-white transition hover:bg-emerald-400">
            WhatsApp Us
          </a>
          <a href={`tel:${PHONE_TEL}`} className="rounded-md bg-cyan-500 px-7 py-3.5 font-semibold text-[#06141f] transition hover:bg-cyan-400">
            ☎ {PHONE}
          </a>
          <Link href="/contact" className="rounded-md border border-white/30 px-7 py-3.5 font-semibold text-white transition hover:bg-white/10">
            Request a Quote
          </Link>
        </div>
      </div>
    </section>
  );
}

export function ContactBlock() {
  return (
    <section className="bg-slate-50 px-6 py-20">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-cyan-500">Get In Touch</span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0b2545] sm:text-4xl">Ready when you are</h2>
          <p className="mt-3 text-slate-500">
            Send us the details and we&apos;ll get back to you with a free,
            no-obligation quote. Prefer to talk? Give us a call.
          </p>
          <div className="mt-8 flex flex-col border-t-2 border-[#0b2545]">
            <a href={`tel:${PHONE_TEL}`} className="flex items-center justify-between border-b border-slate-200 py-4 text-slate-600 transition hover:text-[#0b2545]">
              <strong className="font-bold text-[#0b2545]">Call</strong>
              <span>{PHONE}</span>
            </a>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between border-b border-slate-200 py-4 text-slate-600 transition hover:text-[#0b2545]">
              <strong className="font-bold text-[#0b2545]">WhatsApp</strong>
              <span>Chat with us</span>
            </a>
            <a href={`mailto:${EMAIL}`} className="flex items-center justify-between gap-4 border-b border-slate-200 py-4 text-slate-600 transition hover:text-[#0b2545]">
              <strong className="font-bold text-[#0b2545]">Email</strong>
              <span className="truncate text-right">{EMAIL}</span>
            </a>
            <div className="flex items-center justify-between border-b border-slate-200 py-4 text-slate-600">
              <strong className="font-bold text-[#0b2545]">Area</strong>
              <span>Cape Town &amp; surrounding</span>
            </div>
          </div>
          <div className="mt-6 overflow-hidden rounded-xl border border-slate-200">
            <iframe
              title="AirTech service area — Cape Town"
              src="https://www.google.com/maps?q=Cape%20Town&output=embed"
              loading="lazy"
              className="h-64 w-full border-0"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <div className="rounded-xl border border-slate-100 bg-white p-6 shadow-xl sm:p-8">
          <h3 className="mb-5 text-lg font-bold text-[#0b2545]">Request a free quote</h3>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

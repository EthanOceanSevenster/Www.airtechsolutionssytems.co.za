import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import ContactForm from "@/components/ContactForm";
import { PHONE, PHONE_TEL, EMAIL, WHATSAPP, HOURS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get a free, no-obligation aircon or refrigeration quote from AirTech Solution Systems. Call 075 015 4149 or send us a message.",
};

const STEPS = [
  { n: "1", t: "You reach out", d: "Send the form, call or WhatsApp with your details." },
  { n: "2", t: "We quote", d: "We assess and send a clear, no-obligation price." },
  { n: "3", t: "We sort it", d: "We book a time and get the job done right." },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        label="Get In Touch"
        title="Ready when you are"
        subtitle="Call, WhatsApp or send the form and we'll get back to you with a free, no-obligation quote."
      />

      <section className="bg-slate-50 px-6 py-20">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.3fr]">
          {/* Left: details + hours + steps */}
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-[#0b2545]">Contact details</h2>
            <div className="mt-5 flex flex-col border-t-2 border-[#0b2545]">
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

            {/* Hours */}
            <h3 className="mt-10 text-lg font-bold text-[#0b2545]">Business hours</h3>
            <ul className="mt-3 rounded-xl border border-slate-200 bg-white p-2 shadow-sm">
              {HOURS.map((h) => (
                <li key={h.day} className="flex items-center justify-between px-3 py-2.5 text-sm">
                  <span className="font-medium text-[#0b2545]">{h.day}</span>
                  <span className="text-slate-500">{h.time}</span>
                </li>
              ))}
            </ul>

            {/* What happens next */}
            <h3 className="mt-10 text-lg font-bold text-[#0b2545]">What happens next</h3>
            <div className="mt-3 space-y-3">
              {STEPS.map((s) => (
                <div key={s.n} className="flex gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cyan-500 text-sm font-bold text-white">{s.n}</span>
                  <div>
                    <p className="font-semibold text-[#0b2545]">{s.t}</p>
                    <p className="text-sm text-slate-500">{s.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <div className="rounded-xl border border-slate-100 bg-white p-6 shadow-xl sm:p-8">
            <h3 className="mb-5 text-lg font-bold text-[#0b2545]">Request a free quote</h3>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Full-width map */}
      <section className="h-[420px] w-full">
        <iframe
          title="AirTech service area — Cape Town"
          src="https://www.google.com/maps?q=Cape%20Town&output=embed"
          loading="lazy"
          className="h-full w-full border-0"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </>
  );
}

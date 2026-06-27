"use client";

import { useState } from "react";
import { submitQuote, type QuoteRequest } from "@/lib/api";

const SERVICES = [
  "Aircon Installation",
  "Service / Maintenance",
  "Repair",
  "Regas",
  "Cold Room",
  "Server Room / UPS Cooling",
  "Restaurant Ventilation",
  "Other",
];

const PROPERTY_TYPES = ["Residential", "Commercial", "Industrial"];

const EMPTY: QuoteRequest = {
  name: "",
  phone: "",
  email: "",
  service: SERVICES[0],
  propertyType: PROPERTY_TYPES[0],
  message: "",
};

export default function ContactForm() {
  const [form, setForm] = useState<QuoteRequest>(EMPTY);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const [feedback, setFeedback] = useState("");

  function update<K extends keyof QuoteRequest>(key: K, value: QuoteRequest[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setFeedback("");
    try {
      const res = await submitQuote(form);
      setStatus("sent");
      setFeedback(res.message);
      setForm(EMPTY);
    } catch (err) {
      setStatus("error");
      setFeedback(
        err instanceof Error ? err.message : "Something went wrong. Please call us."
      );
    }
  }

  const fieldClass =
    "w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder-slate-400 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20";

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <input
          required
          className={fieldClass}
          placeholder="Full name *"
          value={form.name}
          onChange={(e) => update("name", e.target.value)}
        />
        <input
          required
          className={fieldClass}
          placeholder="Phone number *"
          value={form.phone}
          onChange={(e) => update("phone", e.target.value)}
        />
      </div>

      <input
        required
        type="email"
        className={fieldClass}
        placeholder="Email address *"
        value={form.email}
        onChange={(e) => update("email", e.target.value)}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <select
          className={fieldClass}
          value={form.service}
          onChange={(e) => update("service", e.target.value)}
        >
          {SERVICES.map((s) => (
            <option key={s} value={s} className="bg-white text-slate-900">
              {s}
            </option>
          ))}
        </select>
        <select
          className={fieldClass}
          value={form.propertyType}
          onChange={(e) => update("propertyType", e.target.value)}
        >
          {PROPERTY_TYPES.map((p) => (
            <option key={p} value={p} className="bg-white text-slate-900">
              {p}
            </option>
          ))}
        </select>
      </div>

      <textarea
        required
        rows={4}
        className={fieldClass}
        placeholder="Tell us about the job — location, what you need, etc. *"
        value={form.message}
        onChange={(e) => update("message", e.target.value)}
      />

      <button
        type="submit"
        disabled={status === "sending"}
        className="rounded-lg bg-[#0b2545] px-6 py-3.5 font-semibold text-white shadow-sm transition hover:bg-[#16365f] disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Request a Free Quote"}
      </button>

      {status === "sent" && (
        <p className="rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-700 ring-1 ring-emerald-200">
          ✓ {feedback}
        </p>
      )}
      {status === "error" && (
        <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700 ring-1 ring-red-200">
          {feedback} You can also call us on 075 015 4149.
        </p>
      )}
    </form>
  );
}

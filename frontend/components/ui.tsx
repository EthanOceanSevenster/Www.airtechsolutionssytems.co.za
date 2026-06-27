export function Icon({ d, size = 28 }: { d: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={d} />
    </svg>
  );
}

export function SectionHeader({
  label,
  title,
  subtitle,
  dark = false,
}: {
  label: string;
  title: string;
  subtitle?: string;
  dark?: boolean;
}) {
  return (
    <div className="mb-14 text-center">
      <span className="text-xs font-bold uppercase tracking-[0.25em] text-cyan-500">{label}</span>
      <h2 className={`mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl ${dark ? "text-white" : "text-[#0b2545]"}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mx-auto mt-3 max-w-xl ${dark ? "text-slate-400" : "text-slate-500"}`}>{subtitle}</p>
      )}
    </div>
  );
}

/** Hero band for interior pages. */
export function PageHeader({
  label,
  title,
  subtitle,
}: {
  label: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="bg-[#0b2545] px-6 py-20 text-center sm:py-24">
      <div className="mx-auto max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-[0.3em] text-cyan-400">{label}</span>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">{title}</h1>
        {subtitle && <p className="mx-auto mt-4 max-w-xl text-slate-300">{subtitle}</p>}
      </div>
    </section>
  );
}

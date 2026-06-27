"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";

export interface GalleryItem {
  src: string;
  caption: string;
  category?: string;
}

export default function Gallery({
  items,
  filters = false,
}: {
  items: GalleryItem[];
  filters?: boolean;
}) {
  const categories = useMemo(() => {
    const set = Array.from(new Set(items.map((i) => i.category).filter(Boolean))) as string[];
    return ["All", ...set];
  }, [items]);

  const [filter, setFilter] = useState("All");
  const shown = useMemo(
    () => (filter === "All" ? items : items.filter((i) => i.category === filter)),
    [items, filter]
  );

  const [index, setIndex] = useState<number | null>(null);
  const open = index !== null;

  const close = useCallback(() => setIndex(null), []);
  const prev = useCallback(
    () => setIndex((i) => (i === null ? i : (i - 1 + shown.length) % shown.length)),
    [shown.length]
  );
  const next = useCallback(
    () => setIndex((i) => (i === null ? i : (i + 1) % shown.length)),
    [shown.length]
  );

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close, prev, next]);

  return (
    <>
      {filters && categories.length > 2 && (
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => { setFilter(c); setIndex(null); }}
              className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition ${
                filter === c
                  ? "border-cyan-500 bg-cyan-500 text-white"
                  : "border-slate-300 bg-white text-slate-600 hover:border-[#0b2545] hover:text-[#0b2545]"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        {shown.map((g, i) => (
          <button
            key={g.src}
            onClick={() => setIndex(i)}
            className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-slate-200 bg-slate-100"
          >
            <Image
              src={g.src}
              alt={g.caption}
              fill
              sizes="(max-width: 640px) 50vw, 33vw"
              className="object-cover transition duration-500 group-hover:scale-105"
            />
            {g.category && (
              <span className="absolute left-3 top-3 rounded-full bg-black/55 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
                {g.category}
              </span>
            )}
            <span className="absolute inset-x-0 bottom-0 flex items-end bg-gradient-to-t from-black/75 to-transparent p-3 text-left text-xs font-medium text-white opacity-0 transition group-hover:opacity-100">
              {g.caption}
            </span>
          </button>
        ))}
      </div>

      {open && index !== null && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4" onClick={close}>
          <button onClick={close} aria-label="Close" className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full text-2xl text-white transition hover:bg-white/10">
            ✕
          </button>
          <button onClick={(e) => { e.stopPropagation(); prev(); }} aria-label="Previous" className="absolute left-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-2xl text-white transition hover:bg-white/20">
            ‹
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={shown[index].src}
            alt={shown[index].caption}
            className="max-h-[85vh] max-w-[90vw] rounded object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <button onClick={(e) => { e.stopPropagation(); next(); }} aria-label="Next" className="absolute right-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-2xl text-white transition hover:bg-white/20">
            ›
          </button>
          <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-center text-sm text-white/80">
            {shown[index].caption}
          </p>
        </div>
      )}
    </>
  );
}

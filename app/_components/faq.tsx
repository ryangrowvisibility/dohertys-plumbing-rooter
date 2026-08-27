"use client";

import { useState } from "react";

export default function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-[color:var(--hairline)] border-y border-[color:var(--hairline)]">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={i}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              className="w-full flex items-start justify-between gap-6 py-6 md:py-8 text-left group"
              aria-expanded={isOpen}
              aria-controls={`faq-${i}`}
            >
              <span className="flex items-baseline gap-4 md:gap-6">
                <span className="font-mono text-[0.68rem] uppercase tracking-[0.25em] text-[color:var(--bronze)]">
                  Q.{String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-xl md:text-2xl font-bold text-[color:var(--ink)] leading-tight group-hover:text-[color:var(--bronze-deep)] transition-colors duration-500"
                  style={{ transitionTimingFunction: "cubic-bezier(0.23,1,0.32,1)" }}>
                  {it.q}
                </span>
              </span>
              <span
                className={`shrink-0 inline-flex items-center justify-center w-11 h-11 rounded-full border border-[color:var(--hairline-2)] transition-all duration-500 ${isOpen ? "bg-[color:var(--bronze)] text-[color:var(--cream)] border-transparent rotate-45" : "text-[color:var(--ink-2)]"}`}
                style={{ transitionTimingFunction: "cubic-bezier(0.23,1,0.32,1)" }}
                aria-hidden
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                </svg>
              </span>
            </button>
            <div
              id={`faq-${i}`}
              className={`grid transition-all duration-500 ${isOpen ? "grid-rows-[1fr] opacity-100 pb-8" : "grid-rows-[0fr] opacity-0"}`}
              style={{ transitionTimingFunction: "cubic-bezier(0.23,1,0.32,1)" }}
            >
              <div className="overflow-hidden pl-14 md:pl-24 pr-14">
                <p className="font-body text-base md:text-lg leading-[1.7] text-[color:var(--ink-2)] max-w-2xl">
                  {it.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

"use client";

import * as React from "react";
import { Menu, X } from "lucide-react";

import { cn } from "@/lib/utils";

const NAV = [
  { label: "Process", href: "#process" },
  { label: "What we deliver", href: "#services" },
  { label: "Questions", href: "#faq" },
];

export function SiteHeader() {
  const [open, setOpen] = React.useState(false);

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4 sm:top-6 sm:px-6">
      <div className="mx-auto max-w-5xl rounded-full border-2 border-ink bg-paper shadow-[0_4px_0_0_var(--color-ink)]">
        <div className="flex h-14 items-center justify-between pl-6 pr-3">
          <a
            href="#top"
            className="font-display text-xl leading-none tracking-tight transition-colors hover:text-royal"
          >
            Meridian
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="readout text-ink/70 transition-colors hover:text-royal"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              className="readout rounded-full bg-ink px-5 py-2.5 text-paper transition-colors hover:bg-royal"
            >
              Book a call
            </a>
          </nav>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex size-10 items-center justify-center rounded-full text-ink md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "mx-auto mt-2 max-w-5xl overflow-hidden rounded-3xl border-2 border-ink bg-paper shadow-[0_4px_0_0_var(--color-ink)] md:hidden",
          open ? "block" : "hidden"
        )}
      >
        <nav className="flex flex-col px-6 py-3">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="readout border-b border-ink/10 py-4 text-ink last:border-0"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="readout mb-3 mt-2 rounded-full bg-ink px-5 py-3.5 text-center text-paper"
          >
            Book a call
          </a>
        </nav>
      </div>
    </header>
  );
}

import {
  ArrowUpRight,
  BadgePercent,
  CalendarDays,
  Camera,
  Clapperboard,
  Mail,
  Megaphone,
  MonitorPlay,
  Palette,
  Scissors,
  Search,
  Smartphone,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "@/components/reveal";
import { SiteHeader } from "@/components/site-header";
import { HeroScene } from "@/components/hero-scene";

/* ------------------------------------------------------------------ data --- */

const TICKER = [
  { label: "YouTube" },
  { label: "Social Media Management", tone: "butter" },
  { label: "Paid Ads" },
  { label: "Email Marketing" },
  { label: "Short-Form Video", tone: "peri" },
  { label: "Branding" },
  { label: "Lead Generation" },
] as const;

const LEADS = [
  { time: "6:04 AM", name: "Dana W.", note: "Wants a listing consult" },
  { time: "7:31 AM", name: "Marcus R.", note: "Asked about your duplex video" },
  { time: "8:47 AM", name: "Priya S.", note: "Booked a valuation call" },
];

const SERVICES = [
  {
    icon: Users,
    title: "Social Media Management",
    body: "Your feeds run daily without you touching them — planned, posted, and engaged with, so the market sees an operator who never goes quiet.",
  },
  {
    icon: BadgePercent,
    title: "Paid Ads",
    body: "Meta and Google campaigns built around listings and offers that convert — tracked to the lead, not the like.",
  },
  {
    icon: Mail,
    title: "Email Marketing",
    body: "Nurture sequences and market updates that keep your list warm, so past clients and cold leads come back when it's time to move.",
  },
  {
    icon: MonitorPlay,
    title: "YouTube",
    body: "Long-form authority content — market breakdowns, tours, and guides that rank, compound, and sell while you sleep.",
  },
  {
    icon: Smartphone,
    title: "Short-Form Video",
    body: "Reels, Shorts, and TikToks cut for the scroll — hooks in the first second, your face in front of the right buyers.",
  },
  {
    icon: Palette,
    title: "Branding & Creative",
    body: "Identity, design, and messaging that make you look like the operator you are — before the first conversation starts.",
  },
];

const PROCESS = [
  {
    title: "Research",
    body: "We start inside your market: your buyers, your competitors, what's actually converting in your zip codes. A meticulous research pass surfaces the angle other operators miss — and everything we make points down it.",
    bar: "bg-butter",
    icons: [Search, TrendingUp, Target],
  },
  {
    title: "Strategizing",
    body: "Research becomes a plan: the channels, the content calendar, the offers, the budget. You see exactly what ships, where, and why — one strategy, every platform pulling the same direction.",
    bar: "bg-royal",
    icons: [Megaphone, CalendarDays, BadgePercent],
  },
  {
    title: "Production",
    body: "Then we make it, in-house. Shoots, edits, copy, and design on a weekly cadence — reviewed against the numbers and sharpened every cycle. No handoffs, no drop in quality.",
    bar: "bg-blush",
    icons: [Camera, Clapperboard, Scissors],
  },
];

const FAQ = [
  {
    q: "Do you only work with real estate operators?",
    a: "Yes — entirely. Agents, brokerages, developers, and investors. Everything we do is grounded in a deep understanding of the industry, and that focus is exactly why the work converts.",
  },
  {
    q: "Which channels do you cover?",
    a: "All of them: social media management, paid ads, email marketing, YouTube, and short-form video — plus the branding underneath. One team, one strategy, every platform.",
  },
  {
    q: "Do you handle production, or just strategy?",
    a: "Both, in one place. Strategy sets the direction and our in-house production team carries it through — shoots, edits, copy, and design — with no handoffs and no drop in quality.",
  },
  {
    q: "How fast will I see leads?",
    a: "Paid campaigns typically produce leads in the first two to four weeks. The organic engine — social, YouTube, email — compounds over the following months and keeps producing after the ad spend stops.",
  },
  {
    q: "How do engagements start?",
    a: "With a strategy call. We dig into your market, come back with an honest read on where the leads are, and map the first ninety days. If it's a fit, research starts the same week.",
  },
];

/* ----------------------------------------------------------------- page ---- */

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="top" className="flex-1">
        {/* ============================================================ HERO */}
        <section className="relative overflow-hidden text-paper">
          <HeroScene />

          <div className="relative mx-auto max-w-6xl px-6 pb-40 pt-40 sm:pb-52 sm:pt-48">
            <div className="max-w-2xl">
              <h1 className="font-display text-[2.9rem] leading-[1.06] sm:text-6xl lg:text-7xl">
                <span className="block">Imagine waking up</span>
                <span className="block">
                  to <span className="text-butter">qualified leads</span>
                </span>
                <span className="mt-1 block">
                  <span className="underline decoration-butter decoration-[6px] underline-offset-8">
                    every day.
                  </span>
                </span>
              </h1>
              <p className="mt-9 max-w-md font-mono text-[0.8rem] font-semibold uppercase leading-relaxed tracking-[0.16em] text-[#ffedd0] [text-shadow:0_1px_14px_rgba(28,15,63,0.9)]">
                A dominant online presence is the ultimate unfair advantage.
                Meridian provides strategy-led marketing for real estate
                operators who are ready to scale.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <Button asChild size="lg" variant="butter">
                  <a href="#contact">
                    Book a strategy call
                    <ArrowUpRight className="size-4" />
                  </a>
                </Button>
                <Button asChild size="lg" variant="paper">
                  <a href="#services">What we deliver</a>
                </Button>
              </div>
            </div>
          </div>

          {/* this morning's inbox — the promise, made literal */}
          <div
            aria-hidden
            className="absolute right-[4%] top-32 hidden w-72 flex-col gap-4 lg:flex"
          >
            {LEADS.map((lead, i) => (
              <div
                key={lead.time}
                className="bob rounded-2xl border-2 border-ink bg-paper p-4 text-ink shadow-[4px_4px_0_0_var(--color-ink)]"
                style={{
                  animationDelay: `${i * 0.9}s`,
                  marginLeft: `${(i % 2) * 28}px`,
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="readout text-royal">New qualified lead</span>
                  <span className="font-mono text-[0.65rem] text-ink/50">
                    {lead.time}
                  </span>
                </div>
                <p className="mt-2 text-sm font-bold">{lead.name}</p>
                <p className="text-sm text-ink/60">{lead.note}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ========================================================== TICKER */}
        <div className="overflow-hidden border-y-2 border-ink bg-ink py-3.5 text-paper">
          <div className="marquee-track" aria-hidden>
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 items-center">
                {TICKER.map((item) => (
                  <span
                    key={`${copy}-${item.label}`}
                    className="flex items-center"
                  >
                    <span
                      className={
                        "readout px-2 py-0.5 " +
                        ("tone" in item && item.tone === "butter"
                          ? "bg-butter text-ink"
                          : "tone" in item && item.tone === "peri"
                            ? "bg-peri text-ink"
                            : "text-paper")
                      }
                    >
                      {item.label}
                    </span>
                    <span className="mx-5 text-butter">•</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
          <span className="sr-only">
            YouTube, social media management, paid ads, email marketing,
            short-form video, branding, lead generation.
          </span>
        </div>

        {/* ======================================================= STATEMENT */}
        <section className="relative overflow-hidden bg-paper">
          {/* the ribbon resurfaces from the hero */}
          <svg
            aria-hidden
            viewBox="0 0 300 400"
            className="pointer-events-none absolute -right-10 top-0 hidden h-full w-auto sm:block"
          >
            <path
              d="M210 -20 C 120 120, 300 220, 190 420"
              stroke="var(--color-flame)"
              strokeWidth="14"
              fill="none"
              strokeLinecap="round"
            />
          </svg>
          {/* yellow index tab on the spine */}
          <div className="absolute left-0 top-10 hidden bg-butter px-1.5 py-5 sm:block">
            <span className="readout text-ink [writing-mode:vertical-rl]">
              Meridian & Co.
            </span>
          </div>

          <div className="relative mx-auto max-w-4xl px-6 py-20 sm:py-28">
            <Reveal>
              <p className="font-slant text-2xl leading-snug sm:text-4xl">
                We&rsquo;re a full-service branding agency helping real estate
                operators <span className="bg-butter px-1">strengthen</span>{" "}
                their reputation,{" "}
                <span className="bg-butter px-1">expand</span> their influence,
                and <span className="bg-butter px-1">grow</span> their
                business.
              </p>
            </Reveal>
          </div>
        </section>

        {/* ======================================================== SERVICES */}
        <section id="services" className="scroll-mt-24 bg-royal text-paper">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
            <Reveal>
              <div className="flex flex-wrap items-center justify-between gap-6">
                <h2 className="font-slant text-5xl sm:text-6xl">
                  Our services
                </h2>
                <span
                  className="text-2xl tracking-[0.4em] text-butter"
                  aria-hidden
                >
                  ★★★★★★★
                </span>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="mt-10 grid gap-3 bg-cream p-3 sm:grid-cols-2 lg:grid-cols-3">
                {SERVICES.map((s) => (
                  <div
                    key={s.title}
                    className="group flex flex-col bg-peri p-7 text-ink transition-transform duration-200 hover:-translate-y-1"
                  >
                    <div className="flex size-11 items-center justify-center rounded-full border-2 border-ink bg-paper transition-colors group-hover:bg-butter">
                      <s.icon className="size-5" />
                    </div>
                    <h3 className="font-display mt-6 text-xl">{s.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink/75">
                      {s.body}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ========================================================= PROCESS */}
        <section id="process" className="scroll-mt-24 bg-smoke">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
            <Reveal>
              <h2 className="font-slant text-5xl text-forest sm:text-6xl">
                Our process
              </h2>
            </Reveal>

            <div className="mt-8">
              {PROCESS.map((step, i) => (
                <Reveal key={step.title} delay={i * 80}>
                  <div className="grid items-center gap-10 border-t-2 border-ink/10 py-14 md:grid-cols-[1.2fr_1fr]">
                    <div>
                      <h3 className="font-display text-4xl text-ink/35 sm:text-5xl">
                        {step.title}
                      </h3>
                      <p className="mt-5 max-w-lg leading-relaxed text-ink/70">
                        {step.body}
                      </p>
                    </div>

                    {/* icon tiles pinned to a colored bar, scrapbook-style */}
                    <div className="relative mx-auto h-32 w-full max-w-xs">
                      <div
                        className={`absolute inset-x-0 top-1/2 h-16 -translate-y-1/2 ${step.bar}`}
                      />
                      {step.icons.map((Icon, j) => (
                        <div
                          key={j}
                          className="absolute top-1/2 flex size-16 -translate-y-1/2 items-center justify-center rounded-2xl border-2 border-ink bg-paper shadow-[3px_3px_0_0_var(--color-ink)]"
                          style={{
                            left: `${8 + j * 34}%`,
                            transform: `translateY(-50%) rotate(${(j - 1) * 7}deg)`,
                          }}
                        >
                          <Icon className="size-7 text-ink" />
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ===================================================== MARKER BAND */}
        <section className="bg-butter">
          <div className="mx-auto max-w-3xl px-6 py-16 text-center sm:py-20">
            <Reveal>
              <p className="font-marker text-2xl leading-relaxed text-ink sm:text-4xl">
                &ldquo;A dominant online presence is the ultimate unfair
                advantage.&rdquo;
              </p>
            </Reveal>
          </div>
        </section>

        {/* ============================================================= FAQ */}
        <section id="faq" className="relative scroll-mt-24 overflow-hidden bg-cream">
          {/* pressed-flower line art in the corner, like the sketch */}
          <svg
            aria-hidden
            viewBox="0 0 200 200"
            className="pointer-events-none absolute -bottom-8 -left-8 size-64 text-ink/10"
          >
            <g fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M100 200 C 95 150, 105 120, 100 80" />
              <path d="M100 120 C 70 110, 55 90, 60 60" />
              <path d="M100 100 C 130 95, 150 75, 148 45" />
              <circle cx="100" cy="70" r="14" />
              <ellipse cx="100" cy="46" rx="8" ry="14" />
              <ellipse cx="122" cy="62" rx="8" ry="14" transform="rotate(70 122 62)" />
              <ellipse cx="78" cy="62" rx="8" ry="14" transform="rotate(-70 78 62)" />
              <ellipse cx="113" cy="88" rx="8" ry="14" transform="rotate(140 113 88)" />
              <ellipse cx="87" cy="88" rx="8" ry="14" transform="rotate(-140 87 88)" />
              <ellipse cx="60" cy="52" rx="5" ry="9" transform="rotate(-40 60 52)" />
              <ellipse cx="148" cy="38" rx="5" ry="9" transform="rotate(30 148 38)" />
            </g>
          </svg>

          <div className="relative mx-auto max-w-6xl px-6 py-20 sm:py-24">
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
              <Reveal>
                <div>
                  <h2 className="font-slant text-4xl leading-tight sm:text-5xl">
                    Frequently asked questions
                  </h2>
                  <p className="mt-6 max-w-sm text-ink/60">
                    Still wondering about something? Ask us directly on a
                    strategy call — a real strategist answers.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={80}>
                <Accordion type="single" collapsible className="w-full">
                  {FAQ.map((item) => (
                    <AccordionItem key={item.q} value={item.q}>
                      <AccordionTrigger>{item.q}</AccordionTrigger>
                      <AccordionContent>{item.a}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ============================================================= CTA */}
        <section id="contact" className="scroll-mt-24 bg-cream pb-24 pt-4 sm:pb-28">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <Reveal>
              <div className="rounded-[3rem] bg-blush px-6 py-20 text-center sm:rounded-[5rem] sm:px-12 sm:py-28">
                <p className="font-marker text-xl text-ink/70 sm:text-2xl">
                  ready when you are —
                </p>
                <h2 className="font-display mx-auto mt-4 max-w-2xl text-4xl leading-[1.05] sm:text-6xl">
                  Wake up to a full pipeline.
                </h2>
                <p className="mx-auto mt-6 max-w-md text-ink/70">
                  Tell us where you&rsquo;re trying to take your business.
                  We&rsquo;ll come back with an honest read on what it takes to
                  dominate your market.
                </p>
                <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <Button asChild size="lg">
                    <a href="mailto:hello@meridian.agency">
                      Book a strategy call
                      <ArrowUpRight className="size-4" />
                    </a>
                  </Button>
                  <Button asChild size="lg" variant="ghost">
                    <a href="mailto:hello@meridian.agency">
                      hello@meridian.agency
                    </a>
                  </Button>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* =========================================================== FOOTER */}
      <footer className="overflow-hidden bg-navy text-paper/70">
        <div className="mx-auto max-w-6xl px-6 pt-16">
          <div className="flex flex-col justify-between gap-10 md:flex-row">
            <div className="max-w-xs">
              <span className="font-display text-2xl text-paper">Meridian</span>
              <p className="mt-4 text-sm leading-relaxed">
                A full-service branding and marketing agency for real estate
                operators ready to scale.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
              <div className="flex flex-col gap-3">
                <span className="readout text-paper/40">Navigate</span>
                <a href="#process" className="text-sm hover:text-paper">
                  Process
                </a>
                <a href="#services" className="text-sm hover:text-paper">
                  What we deliver
                </a>
                <a href="#faq" className="text-sm hover:text-paper">
                  Questions
                </a>
              </div>
              <div className="flex flex-col gap-3">
                <span className="readout text-paper/40">Connect</span>
                <a
                  href="mailto:hello@meridian.agency"
                  className="text-sm hover:text-paper"
                >
                  Email
                </a>
                <a href="#" className="text-sm hover:text-paper">
                  Instagram
                </a>
                <a href="#" className="text-sm hover:text-paper">
                  YouTube
                </a>
              </div>
              <div className="flex flex-col gap-3">
                <span className="readout text-paper/40">Focus</span>
                <span className="text-sm">Real estate</span>
                <span className="text-sm">Operators</span>
                <span className="text-sm">Est. 2014</span>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-paper/15 pt-6 sm:flex-row sm:items-center">
            <span className="readout text-paper/40">
              © {new Date().getFullYear()} Meridian Agency
            </span>
            <span className="readout text-paper/40">
              Wake up to qualified leads.
            </span>
          </div>

          <div
            aria-hidden
            className="font-display -mb-[4vw] mt-10 select-none text-center text-[17vw] leading-[0.8] text-paper/10"
          >
            Meridian
          </div>
        </div>
      </footer>
    </>
  );
}

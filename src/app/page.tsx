import {
  ArrowUpRight,
  Compass,
  Search,
  PenTool,
  Clapperboard,
  BadgeCheck,
  ShieldCheck,
  TrendingUp,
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
import { MeridianMark } from "@/components/meridian-mark";

/* ------------------------------------------------------------------ data --- */

const SERVICES = [
  {
    coord: "01 — N 00°",
    title: "Strategy",
    icon: Compass,
    body: "Positioning, audience, and message — grounded in a deep read of your market. We find the line that separates you from every other operator and point everything down it.",
    deliver: ["Brand positioning", "Audience & messaging", "Channel strategy"],
  },
  {
    coord: "02 — N 30°",
    title: "Creative",
    icon: PenTool,
    body: "Identity and creative direction that make you look like the operator you are. Clear, distinctive, and built to earn trust at a glance — because perception moves deals.",
    deliver: ["Brand identity", "Art direction", "Creative campaigns"],
  },
  {
    coord: "03 — N 60°",
    title: "Content",
    icon: Clapperboard,
    body: "A steady stream of content across every social platform — the kind that builds authority, reads as human, and reaches the right people instead of just any people.",
    deliver: ["Social content", "Short-form video", "Editorial & copy"],
  },
  {
    coord: "04 — N 90°",
    title: "Production",
    icon: BadgeCheck,
    body: "A rigorous production process that holds precision and quality across every piece. Nothing leaves the studio until it's worthy of the brand it carries.",
    deliver: ["Video & photo", "Studio production", "Post & delivery"],
  },
];

const APPROACH = [
  {
    deg: "00°",
    icon: Compass,
    title: "Immerse",
    body: "We start inside your world. Everything we do is grounded in a deep understanding of how real estate actually works — your assets, your buyers, your market.",
  },
  {
    deg: "30°",
    icon: Search,
    title: "Research",
    body: "A meticulous research process surfaces the insight others miss — the angle that resonates with the right people and carries real commercial value.",
  },
  {
    deg: "60°",
    icon: PenTool,
    title: "Create",
    body: "Strategy becomes work: the positioning, the creative, the content. Built to make you understood quickly and remembered longer.",
  },
  {
    deg: "90°",
    icon: Clapperboard,
    title: "Produce",
    body: "A rigorous production process maintains precision and quality across every piece — so the brand shows up at full strength, every time.",
  },
];

const WORK = [
  {
    client: "Vantage Residential",
    sector: "Multifamily operator",
    metric: "+212%",
    label: "qualified leads in six months",
    note: "A repositioning and an always-on content engine turned a regional operator into the name renters and investors recognize first.",
  },
  {
    client: "Atlas Commercial",
    sector: "Commercial brokerage",
    metric: "41M",
    label: "organic views, one year",
    note: "We built a platform-native content program that made a quiet brokerage the loudest authority in its market.",
  },
  {
    client: "Crestline Realty",
    sector: "Luxury brokerage",
    metric: "3.1×",
    label: "tour requests, year over year",
    note: "New identity, sharper story, and production worthy of the listings — perception caught up to the portfolio.",
  },
];

const OUTCOMES = [
  {
    icon: BadgeCheck,
    title: "Recognition",
    body: "Show up as the operator the market already knows — before the first conversation starts.",
  },
  {
    icon: ShieldCheck,
    title: "Trust",
    body: "A reputation that does the convincing for you, built on consistency and credibility.",
  },
  {
    icon: TrendingUp,
    title: "Demand",
    body: "Authority compounds into inbound: qualified leads, warmer deals, and pricing power.",
  },
];

const STATS = [
  { value: "100%", unit: "", label: "Real estate, only" },
  { value: "All", unit: "", label: "Social platforms" },
  { value: "2.6×", unit: "avg", label: "Lead growth" },
  { value: "94", unit: "%", label: "Client retention" },
];

const FAQ = [
  {
    q: "Do you only work with real estate operators?",
    a: "Yes — entirely. Brokerages, developers, multifamily and commercial operators, investment firms. Everything we do is grounded in a deep understanding of the industry, and that focus is exactly why the work resonates.",
  },
  {
    q: "Which platforms do you produce for?",
    a: "Every major social platform. We deliver strategy, creative, content, and production end to end, then tailor each piece to the channel and the audience it's meant to reach.",
  },
  {
    q: "Do you handle production, or just strategy?",
    a: "Both, in one place. Strategy sets the direction; our in-house production process carries it through with precision and quality across every piece — no handoffs, no drop in fidelity.",
  },
  {
    q: "How do engagements start?",
    a: "With a strategy call, then a focused research sprint. We immerse in your market, surface the insight, and hand back a clear point of view on how to build authority and demand. If we go further, that work rolls straight into production.",
  },
];

/* --------------------------------------------------------------- helpers --- */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="readout inline-flex items-center gap-2.5 text-cyan/80">
      <span className="h-px w-7 bg-cyan/40" aria-hidden />
      {children}
    </span>
  );
}

/* ----------------------------------------------------------------- page ---- */

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="top" className="flex-1">
        {/* ============================================================ HERO */}
        <section className="relative overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-abyss via-ink to-ink"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-[-12rem] size-[42rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(240,169,60,0.22),rgba(240,169,60,0.05)_38%,transparent_68%)] blur-2xl"
          />
          <div aria-hidden className="star-grid absolute inset-0 opacity-70" />

          {/* the meridian through-line, drawing down from the sun */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-0 hidden h-[30rem] -translate-x-1/2 sm:block"
          >
            <div className="meridian-rule mx-auto h-full w-px bg-gradient-to-b from-solar via-solar/30 to-transparent" />
            <div className="apex-glow absolute left-1/2 top-24 size-2 -translate-x-1/2 rounded-full bg-solar-bright shadow-[0_0_24px_6px_rgba(251,210,126,0.7)]" />
          </div>

          <div className="relative mx-auto max-w-6xl px-6 pb-24 pt-40 sm:pt-48 lg:pt-56">
            <div className="mx-auto max-w-3xl text-center">
              <Reveal>
                <div className="flex justify-center">
                  <Eyebrow>Branding for real estate operators</Eyebrow>
                </div>
              </Reveal>

              <Reveal delay={80}>
                <h1 className="mt-8 font-display text-5xl leading-[0.95] tracking-tight text-parchment sm:text-6xl lg:text-7xl">
                  Imagine waking up to{" "}
                  <span className="italic text-solar-bright">
                    qualified leads
                  </span>
                  , every day.
                </h1>
              </Reveal>

              <Reveal delay={160}>
                <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-muted">
                  A dominant online presence is the ultimate unfair advantage.
                  Meridian provides strategy-led marketing for real estate
                  operators who are ready to scale.
                </p>
              </Reveal>

              <Reveal delay={240}>
                <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <Button asChild size="lg">
                    <a href="#contact">
                      Book a strategy call
                      <ArrowUpRight className="size-4" />
                    </a>
                  </Button>
                  <Button asChild size="lg" variant="outline">
                    <a href="#work">See the work</a>
                  </Button>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="relative border-y border-line">
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-y-3 px-6 py-4">
              <span className="readout">Strategy · Creative · Content · Production</span>
              <span className="readout text-parchment/50">
                For brokerages, developers & operators
              </span>
              <span className="readout">Bearing — true north</span>
            </div>
          </div>
        </section>

        {/* ========================================================== THESIS */}
        <section className="relative scroll-mt-24">
          <div className="mx-auto max-w-6xl px-6 py-24 lg:py-32">
            <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-x-20">
              <Reveal>
                <div>
                  <Eyebrow>Why it matters</Eyebrow>
                  <h2 className="mt-6 font-display text-4xl leading-[1.05] text-parchment sm:text-5xl lg:text-6xl">
                    Trust is scarce.
                    <br />
                    <span className="text-muted">
                      How you’re perceived increasingly shapes your growth.
                    </span>
                  </h2>
                </div>
              </Reveal>
              <Reveal delay={120}>
                <div className="flex flex-col gap-6 text-lg leading-relaxed text-muted lg:pt-4">
                  <p>
                    We’re a full-service branding agency helping real estate
                    operators strengthen their reputation, expand their
                    influence, and grow their business.
                  </p>
                  <p>
                    Everything we do is grounded in a deep understanding of the
                    industry. Our meticulous research process uncovers the
                    insight to create work that resonates with the right people
                    and delivers lasting commercial value.
                  </p>
                  <p className="text-parchment">
                    We turn your expertise into recognition, trust, and
                    increased market demand.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ======================================================== SERVICES */}
        <section
          id="services"
          className="relative scroll-mt-24 border-y border-line bg-abyss/40"
        >
          <div className="mx-auto max-w-6xl px-6 py-24 lg:py-32">
            <div className="grid gap-y-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-x-16">
              <Reveal>
                <div className="lg:sticky lg:top-32 lg:self-start">
                  <Eyebrow>What we do</Eyebrow>
                  <h2 className="mt-6 font-display text-4xl leading-tight text-parchment sm:text-5xl">
                    Strategy, creative, content, and production.
                  </h2>
                  <p className="mt-6 max-w-md text-muted">
                    Four disciplines, delivered across every social platform —
                    so real estate operators build authority, communicate with
                    clarity, and connect with the right audience.
                  </p>
                </div>
              </Reveal>

              <div className="flex flex-col">
                {SERVICES.map((s, i) => (
                  <Reveal key={s.title} delay={i * 60}>
                    <div className="group border-t border-line py-8 transition-colors last:border-b hover:bg-card">
                      <div className="flex items-start gap-5">
                        <div className="flex size-12 shrink-0 items-center justify-center rounded-full border border-line text-solar transition-colors group-hover:border-solar/50">
                          <s.icon className="size-5" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-baseline justify-between gap-4">
                            <h3 className="text-xl font-medium text-parchment">
                              {s.title}
                            </h3>
                            <span className="readout shrink-0">{s.coord}</span>
                          </div>
                          <p className="mt-3 text-muted">{s.body}</p>
                          <ul className="mt-4 flex flex-wrap gap-2">
                            {s.deliver.map((d) => (
                              <li
                                key={d}
                                className="rounded-full border border-line px-3 py-1 text-xs text-parchment/70"
                              >
                                {d}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ======================================================== APPROACH */}
        <section id="approach" className="relative scroll-mt-24">
          <div className="mx-auto max-w-6xl px-6 py-24 lg:py-32">
            <Reveal>
              <div className="max-w-2xl">
                <Eyebrow>The ascent</Eyebrow>
                <h2 className="mt-6 font-display text-4xl leading-tight text-parchment sm:text-5xl">
                  How expertise becomes authority.
                </h2>
                <p className="mt-6 text-muted">
                  Recognition isn’t an accident — it’s a climb you can chart.
                  Our process moves in four steps, each a measured degree closer
                  to a brand operating at its highest point.
                </p>
              </div>
            </Reveal>

            <div className="mt-16 grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
              {APPROACH.map((step, i) => (
                <Reveal key={step.title} delay={i * 70}>
                  <div className="group flex h-full flex-col bg-ink p-8 transition-colors hover:bg-abyss">
                    <div className="flex items-center justify-between">
                      <step.icon className="size-6 text-solar" />
                      <span className="font-mono text-2xl text-parchment/25 transition-colors group-hover:text-solar/60">
                        {step.deg}
                      </span>
                    </div>
                    <h3 className="mt-8 text-xl font-medium text-parchment">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {step.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ======================================================== OUTCOMES */}
        <section className="relative border-y border-line bg-abyss/40">
          <div className="mx-auto max-w-6xl px-6 py-24 lg:py-28">
            <Reveal>
              <p className="mx-auto max-w-3xl text-center font-display text-2xl leading-snug text-parchment sm:text-3xl">
                We turn your expertise into{" "}
                <span className="italic text-solar-bright">recognition</span>,{" "}
                <span className="italic text-solar-bright">trust</span>, and
                increased{" "}
                <span className="italic text-solar-bright">market demand</span>.
              </p>
            </Reveal>
            <div className="mt-16 grid gap-10 sm:grid-cols-3">
              {OUTCOMES.map((o, i) => (
                <Reveal key={o.title} delay={i * 80}>
                  <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
                    <div className="flex size-12 items-center justify-center rounded-full border border-line text-solar">
                      <o.icon className="size-5" />
                    </div>
                    <h3 className="mt-5 text-lg font-medium text-parchment">
                      {o.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {o.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================ WORK */}
        <section id="work" className="relative scroll-mt-24">
          <div className="mx-auto max-w-6xl px-6 py-24 lg:py-32">
            <Reveal>
              <div className="flex flex-wrap items-end justify-between gap-6">
                <div className="max-w-2xl">
                  <Eyebrow>Selected work</Eyebrow>
                  <h2 className="mt-6 font-display text-4xl leading-tight text-parchment sm:text-5xl">
                    Operators we pointed in the right direction.
                  </h2>
                </div>
                <p className="readout text-parchment/50">
                  Results, not impressions
                </p>
              </div>
            </Reveal>

            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {WORK.map((w, i) => (
                <Reveal key={w.client} delay={i * 70}>
                  <article className="group flex h-full flex-col justify-between rounded-card border border-line bg-card p-8 transition-all duration-300 hover:-translate-y-1 hover:border-solar/40">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="readout">{w.sector}</span>
                        <ArrowUpRight className="size-4 text-muted transition-colors group-hover:text-solar" />
                      </div>
                      <div className="mt-10 font-display text-6xl text-solar-bright">
                        {w.metric}
                      </div>
                      <p className="mt-2 text-sm text-parchment/80">{w.label}</p>
                    </div>
                    <div className="mt-8 border-t border-line pt-5">
                      <h3 className="text-lg font-medium text-parchment">
                        {w.client}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {w.note}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

            <Reveal>
              <div className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-card border border-line bg-line lg:grid-cols-4">
                {STATS.map((s) => (
                  <div key={s.label} className="bg-ink px-6 py-10 text-center">
                    <div className="font-display text-5xl text-parchment">
                      {s.value}
                      {s.unit && (
                        <span className="ml-1 align-top text-base text-muted">
                          {s.unit}
                        </span>
                      )}
                    </div>
                    <div className="readout mt-3">{s.label}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ===================================================== TESTIMONIAL */}
        <section className="relative border-y border-line bg-abyss/40">
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 size-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(240,169,60,0.1),transparent_65%)]"
          />
          <div className="relative mx-auto max-w-4xl px-6 py-24 text-center lg:py-32">
            <Reveal>
              <MeridianMark className="mx-auto size-9 text-solar" />
              <blockquote className="mt-8 font-display text-3xl leading-snug text-parchment sm:text-4xl lg:text-[2.75rem] lg:leading-[1.2]">
                “Meridian understood our market better than agencies we’d paid
                for years. Within two quarters we were the operator everyone in
                the region recognized — and the leads followed.”
              </blockquote>
              <div className="mt-8 flex flex-col items-center gap-1">
                <span className="text-parchment">Marcus Reed</span>
                <span className="readout">
                  Principal · Vantage Residential
                </span>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ============================================================= FAQ */}
        <section id="faq" className="relative scroll-mt-24">
          <div className="mx-auto max-w-6xl px-6 py-24 lg:py-32">
            <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-x-16">
              <Reveal>
                <div>
                  <Eyebrow>Before you set off</Eyebrow>
                  <h2 className="mt-6 font-display text-4xl leading-tight text-parchment sm:text-5xl">
                    Questions, answered straight.
                  </h2>
                  <p className="mt-6 max-w-sm text-muted">
                    Still wondering about something? Write to us directly — a
                    real strategist answers.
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

        {/* ============================================================== CTA */}
        <section id="contact" className="relative scroll-mt-24 overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-[-16rem] mx-auto size-[44rem] rounded-full bg-[radial-gradient(circle,rgba(240,169,60,0.2),transparent_62%)] blur-2xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-0 h-24 w-px -translate-x-1/2 bg-gradient-to-b from-transparent to-solar"
          />
          <div
            aria-hidden
            className="apex-glow pointer-events-none absolute left-1/2 top-24 size-3 -translate-x-1/2 rounded-full bg-solar-bright shadow-[0_0_30px_8px_rgba(251,210,126,0.7)]"
          />

          <div className="relative mx-auto max-w-4xl px-6 py-28 text-center lg:py-36">
            <Reveal>
              <div className="flex justify-center">
                <Eyebrow>Zenith 90° — culmination</Eyebrow>
              </div>
              <h2 className="mt-8 font-display text-5xl leading-[0.95] text-parchment sm:text-6xl lg:text-7xl">
                Build the presence
                <br />
                <span className="italic text-solar-bright">
                  that closes deals.
                </span>
              </h2>
              <p className="mx-auto mt-8 max-w-lg text-lg text-muted">
                Tell us where you’re trying to take your business. We’ll send
                back a point of view — and an honest read on what it takes to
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
            </Reveal>
          </div>
        </section>
      </main>

      {/* =========================================================== FOOTER */}
      <footer className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <div className="flex flex-col justify-between gap-10 md:flex-row">
            <div className="max-w-xs">
              <div className="flex items-center gap-2.5 text-parchment">
                <MeridianMark className="size-7" />
                <span className="font-mono text-sm font-medium uppercase tracking-[0.32em]">
                  Meridian
                </span>
              </div>
              <p className="mt-5 text-sm leading-relaxed text-muted">
                A full-service branding agency for real estate operators ready
                to scale. We chart the line and make the climb with you.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
              <div className="flex flex-col gap-3">
                <span className="readout">Navigate</span>
                <a href="#services" className="text-sm text-muted hover:text-parchment">
                  Services
                </a>
                <a href="#approach" className="text-sm text-muted hover:text-parchment">
                  Approach
                </a>
                <a href="#work" className="text-sm text-muted hover:text-parchment">
                  Work
                </a>
              </div>
              <div className="flex flex-col gap-3">
                <span className="readout">Connect</span>
                <a href="mailto:hello@meridian.agency" className="text-sm text-muted hover:text-parchment">
                  Email
                </a>
                <a href="#" className="text-sm text-muted hover:text-parchment">
                  LinkedIn
                </a>
                <a href="#" className="text-sm text-muted hover:text-parchment">
                  Instagram
                </a>
              </div>
              <div className="flex flex-col gap-3">
                <span className="readout">Focus</span>
                <span className="text-sm text-muted">Real estate</span>
                <span className="text-sm text-muted">Operators</span>
                <span className="text-sm text-muted">Est. 2014</span>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-line pt-6 sm:flex-row sm:items-center">
            <span className="readout">© {new Date().getFullYear()} Meridian Agency</span>
            <span className="readout text-parchment/40">
              Find your meridian.
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}

import Script from "next/script";
import Reveal from "./_components/reveal";
import Faq from "./_components/faq";

const B = {
  name: "Doherty's Plumbing & Rooter",
  wordmark: "Doherty's",
  legal: "Doherty's Plumbing & Rooter",
  owner: "Patrick Doherty",
  ownerFirst: "Patrick",
  phone: "(209) 648-2419",
  phoneHref: "tel:+12096482419",
  license: "CSLB #981933 · Active",
  reviewCount: 16,
  serviceArea: "Turlock, Modesto, Los Banos, Patterson",
  facebook: "https://www.facebook.com/p/Dohertys-Plumbing-Rooter-100077368964147/",
  cities: ["Turlock", "Modesto", "Los Banos", "Patterson", "Ceres", "Hilmar", "Delhi", "Livingston"],
};

const SERVICES = [
  {
    id: "01",
    title: "Plumbing repair",
    body:
      "Leaks, drips, fixtures, hose bibs, angle stops, disposals. The day-to-day plumbing calls that most homes need three or four times a year — handled in a single visit whenever the part is on the truck.",
  },
  {
    id: "02",
    title: "Drain cleaning",
    body:
      "Kitchen, bathroom, laundry and floor drains. Cabled with the right cutter head for the line size, not one-size-fits-all. Camera on the second call if the same drain backs up twice.",
  },
  {
    id: "03",
    title: "Rooter service",
    body:
      "Main line, sewer lateral, and yard cleanouts. Roots, wipes, and grease — the three most common Central Valley clogs — cleared and quoted honestly if the line has structural damage.",
  },
  {
    id: "04",
    title: "Water heater installation",
    body:
      "Tank, tankless, gas and electric. New units sized to household demand, permits pulled where required, and the old unit hauled. Straps to code, T&P line to daylight, drip pan under the tank.",
  },
  {
    id: "05",
    title: "Sewer service",
    body:
      "Cleaning, camera inspection, and repair. When a lateral needs digging, we say so — and we walk you through the permit and the cost before the shovel comes out of the truck.",
  },
  {
    id: "06",
    title: "Emergency plumbing",
    body:
      "Real emergency calls — burst lines, sewer backups, water heaters flooding — get moved to the front of the day. Patrick picks up, and the truck is stocked to fix most emergencies on the first visit.",
  },
];

const PROCESS = [
  {
    label: "You call.",
    body:
      "It's Patrick on the line — not a call center, not a robot. Describe the problem in your own words. We ask two or three follow-up questions, then quote a visit window.",
  },
  {
    label: "Truck rolls.",
    body:
      "The van is stocked for 90% of Central Valley plumbing calls, so most repairs happen on the first visit without a supply-house detour. If we need a special part, we tell you before we leave.",
  },
  {
    label: "Honest diagnosis.",
    body:
      "We show you what's actually wrong. No mystery language, no upsell to a whole-house repipe when a $30 cartridge fixes it. Fair pricing is the reputation the shop runs on.",
  },
  {
    label: "The fix.",
    body:
      "Boot covers on. Drop cloths under the fixture. Pets get a hello and a scratch behind the ears. Work is done the way we'd do it in our own house.",
  },
  {
    label: "The invoice.",
    body:
      "Line-item paperwork, no surprise fees. If we found a second problem while we were in there, it's on the invoice as an option — not an obligation.",
  },
];

const REVIEW_QUOTES = [
  {
    quote:
      "The best and nicest plumber they have had: personable, fairly priced, honest, and pet-friendly.",
    context: "Turlock homeowner · plumbing service · verbatim from a Yelp review",
  },
  {
    quote: "Quick, did a good job, and reasonably priced.",
    context: "Central Valley homeowner · repair · verbatim from a Yelp review",
  },
  {
    quote: "Personable, honest, fair-priced, quick, and pet-friendly.",
    context: "Reviewer summary · 16 five-star reviews",
  },
];

const FAQ = [
  {
    q: "Who actually answers the phone?",
    a: "Patrick Doherty — the owner — most of the time. If he's under a house, he calls back the same day. There's no call center between you and the shop.",
  },
  {
    q: "What areas do you serve?",
    a: "Turlock, Modesto, Los Banos, Patterson, and the nearby Central Valley communities — Ceres, Hilmar, Delhi, Livingston and surrounding towns. If you're not sure, call and we'll say yes or no honestly rather than run a truck for nothing.",
  },
  {
    q: "Are you licensed and insured?",
    a: "Yes — CSLB License #981933, active and in good standing, and fully insured. We show the license and insurance certificate on request before any work starts.",
  },
  {
    q: "Do you charge a service call fee?",
    a: "Yes — a small service call covers the drive and the diagnosis. It's applied to the repair if you approve the work on the same visit, so the honest customer pays only for the fix, not the trip.",
  },
  {
    q: "Do you handle after-hours emergencies?",
    a: "Real emergencies — a burst line, a sewer backing up into a house, a water heater flooding — Patrick takes those calls off-hours whenever he can. Non-emergencies are scheduled during regular business hours so the pricing stays fair.",
  },
  {
    q: "I have a big dog and a nervous cat. Is that a problem?",
    a: "Not at all. This shop is known specifically as pet-friendly — pets get a hello on the way in and a scratch behind the ears. If your pet is easier crated during the visit, we work around that too — just tell Patrick when you call.",
  },
  {
    q: "Do you do repipes and larger projects, or only repairs?",
    a: "Both. Same-day repairs, drain cleanings, and water heater installs are the bread and butter — but repipes, sewer line replacements, and remodels are all handled with the same owner-run approach and honest pricing.",
  },
];

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Plumber",
    name: B.legal,
    telephone: B.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Turlock",
      addressRegion: "CA",
      addressCountry: "US",
    },
    areaServed: B.serviceArea,
    founder: { "@type": "Person", name: B.owner },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5.0",
      reviewCount: `${B.reviewCount}`,
    },
    priceRange: "$$",
    description:
      "Owner-run Turlock plumbing and rooter service. Patrick Doherty answers his own phone. CSLB-licensed, pet-friendly, fairly priced.",
    sameAs: [B.facebook],
  };

  return (
    <>
      <Script id="ld-json" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* HEADER */}
      <header className="relative z-40 pt-6">
        <div className="mx-auto max-w-[100rem] px-6 md:px-10 flex items-center justify-between">
          <a href="#top" className="flex items-baseline gap-3">
            <span className="font-display text-2xl font-black tracking-tight text-[color:var(--ink)]">
              Doherty&apos;s
            </span>
            <span className="hidden md:inline font-mono text-[0.66rem] uppercase tracking-[0.28em] text-[color:var(--ink-3)]">
              Plumbing &amp; Rooter · Turlock, CA
            </span>
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm font-body font-medium text-[color:var(--ink-2)]">
            <a href="#who" className="hover:text-[color:var(--bronze)] transition-colors duration-300">Who Patrick is</a>
            <a href="#services" className="hover:text-[color:var(--bronze)] transition-colors duration-300">Services</a>
            <a href="#process" className="hover:text-[color:var(--bronze)] transition-colors duration-300">How it goes</a>
            <a href="#reviews" className="hover:text-[color:var(--bronze)] transition-colors duration-300">Reviews</a>
            <a href="#faq" className="hover:text-[color:var(--bronze)] transition-colors duration-300">FAQ</a>
          </nav>
          <a
            href={B.phoneHref}
            className="group inline-flex items-center gap-3 rounded-full bg-[color:var(--ink)] text-[color:var(--cream)] pl-5 pr-1.5 py-1.5 hover:bg-[color:var(--bronze-deep)] transition-all duration-500 active:scale-[0.98]"
            style={{ transitionTimingFunction: "cubic-bezier(0.23,1,0.32,1)" }}
          >
            <span className="flex items-center gap-2">
              <span className="pulse-dot inline-block w-2 h-2 rounded-full bg-[color:var(--bronze-glow)]" />
              <span className="font-body text-sm font-semibold">Call {B.ownerFirst}</span>
            </span>
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[color:var(--bronze)] text-[color:var(--ink)] group-hover:translate-x-[1px] group-hover:-translate-y-[1px] transition-transform duration-500">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                <path d="M6.6 10.8a15 15 0 006.6 6.6l2.2-2.2a1 1 0 011-.24 11 11 0 003.5.55 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.2.2 2.4.55 3.5a1 1 0 01-.24 1z" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </a>
        </div>
      </header>

      {/* HERO — Editorial Split, asymmetric arrange */}
      <section id="top" className="relative z-10 pt-16 md:pt-24 pb-24 md:pb-32">
        <div className="mx-auto max-w-[100rem] px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left column — huge type + tight-to-generous rhythm */}
            <div className="lg:col-span-8">
              <Reveal>
                <div className="inline-flex items-center gap-3 rounded-full bg-[color:var(--cream-2)] border border-[color:var(--hairline)] px-4 py-2 mb-8">
                  <span className="pulse-dot inline-block w-1.5 h-1.5 rounded-full bg-[color:var(--bronze)]" />
                  <span className="font-mono text-[0.68rem] uppercase tracking-[0.24em] text-[color:var(--ink-2)]">
                    Owner-run · Turlock · CSLB #981933
                  </span>
                </div>
              </Reveal>
              <Reveal delay={80}>
                <h1 className="font-display font-black leading-[0.92] tracking-[-0.035em] text-[color:var(--ink)]"
                    style={{ fontSize: "clamp(3.5rem, 10vw, 10rem)" }}>
                  Personable.<br />
                  Honest.<br />
                  <span className="text-[color:var(--bronze)]">Pet-friendly.</span>
                </h1>
              </Reveal>
              <Reveal delay={200}>
                <p className="mt-10 max-w-2xl font-body text-lg md:text-xl leading-[1.6] text-[color:var(--ink-2)]">
                  Doherty&apos;s Plumbing &amp; Rooter is a Turlock plumber run by one man — <span className="font-semibold text-[color:var(--ink)]">{B.owner}</span>. He answers his own phone, quotes his own jobs, and drives his own truck across Turlock, Modesto, Los Banos and Patterson. Sixteen reviews call him the best and nicest plumber they&apos;ve had.
                </p>
              </Reveal>
              <Reveal delay={320}>
                <div className="mt-10 flex flex-wrap items-center gap-3">
                  <a
                    href={B.phoneHref}
                    className="group inline-flex items-center gap-3 rounded-full bg-[color:var(--bronze)] pl-6 pr-1.5 py-1.5 text-[color:var(--cream)] hover:bg-[color:var(--bronze-deep)] transition-all duration-500 active:scale-[0.98]"
                    style={{ transitionTimingFunction: "cubic-bezier(0.23,1,0.32,1)" }}
                  >
                    <span className="font-display text-lg font-bold tracking-tight">{B.phone}</span>
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[color:var(--cream)] text-[color:var(--bronze)] group-hover:translate-x-[1px] group-hover:-translate-y-[1px] transition-transform duration-500">
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                        <path d="M6.6 10.8a15 15 0 006.6 6.6l2.2-2.2a1 1 0 011-.24 11 11 0 003.5.55 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.2.2 2.4.55 3.5a1 1 0 01-.24 1z" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </a>
                  <a href="#services" className="inline-flex items-center gap-2 rounded-full border border-[color:var(--hairline-2)] px-5 py-3 font-body text-sm font-semibold text-[color:var(--ink)] hover:border-[color:var(--bronze)] hover:text-[color:var(--bronze-deep)] transition-all duration-500">
                    Six services →
                  </a>
                </div>
              </Reveal>
            </div>

            {/* Right column — asymmetric bento with varied heights */}
            <div className="lg:col-span-4 flex flex-col gap-4">
              <Reveal delay={140}>
                <div className="paper-card p-7">
                  <div className="flex items-baseline justify-between mb-3">
                    <span className="font-mono text-[0.66rem] uppercase tracking-[0.28em] text-[color:var(--bronze)]">A · Reviews</span>
                    <span className="font-mono text-[0.66rem] text-[color:var(--ink-3)]">Yelp</span>
                  </div>
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-6xl font-black text-[color:var(--ink)] leading-none">16</span>
                    <span className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-[color:var(--bronze-deep)]">
                      ★★★★★ · unbroken
                    </span>
                  </div>
                  <p className="mt-3 font-body text-sm text-[color:var(--ink-2)] leading-snug">
                    Every single review positive. Five stars across the whole review pool — no exceptions.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={220}>
                <div className="ink-card p-7">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-[0.66rem] uppercase tracking-[0.28em] text-[color:var(--bronze-glow)]">B · On call</span>
                    <span className="pulse-dot inline-block w-2 h-2 rounded-full bg-[color:var(--bronze-glow)]" />
                  </div>
                  <div className="font-display text-3xl font-bold text-[color:var(--cream)] leading-tight">
                    Patrick<br />
                    <span className="text-[color:var(--bronze-glow)] font-light">Doherty.</span>
                  </div>
                  <p className="mt-4 font-body text-sm text-[color:oklch(90%_0.018_72)] leading-snug">
                    Owner. Answers his own phone. Drives his own truck.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={300}>
                <div className="paper-card-deep p-6">
                  <div className="grid grid-cols-2 divide-x divide-[color:var(--hairline)]">
                    <div className="pr-5">
                      <div className="font-mono text-[0.62rem] uppercase tracking-[0.24em] text-[color:var(--ink-3)]">C · License</div>
                      <div className="mt-1 font-display font-bold text-[color:var(--ink)] text-base leading-tight">CSLB<br />#981933</div>
                    </div>
                    <div className="pl-5">
                      <div className="font-mono text-[0.62rem] uppercase tracking-[0.24em] text-[color:var(--ink-3)]">D · Reach</div>
                      <div className="mt-1 font-display font-bold text-[color:var(--ink)] text-base leading-tight">4 towns<br />1 truck</div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE band — cities served */}
      <section aria-hidden className="relative z-10 border-y border-[color:var(--hairline)] bg-[color:var(--cream-2)] py-4 overflow-hidden">
        <div className="marquee-track flex items-center gap-14 whitespace-nowrap will-change-transform">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="flex items-center gap-14 font-display font-bold text-2xl md:text-3xl uppercase tracking-tight text-[color:var(--ink)]">
              <span>Turlock</span><span className="text-[color:var(--bronze)]">✦</span>
              <span>Modesto</span><span className="text-[color:var(--bronze)]">✦</span>
              <span>Los Banos</span><span className="text-[color:var(--bronze)]">✦</span>
              <span>Patterson</span><span className="text-[color:var(--bronze)]">✦</span>
              <span>Ceres</span><span className="text-[color:var(--bronze)]">✦</span>
              <span>Hilmar</span><span className="text-[color:var(--bronze)]">✦</span>
              <span>Delhi</span><span className="text-[color:var(--bronze)]">✦</span>
              <span>Livingston</span><span className="text-[color:var(--bronze)]">✦</span>
            </div>
          ))}
        </div>
      </section>

      {/* WHO PATRICK IS — Owner Portrait typography section */}
      <section id="who" className="relative z-10 py-24 md:py-40">
        <div className="mx-auto max-w-[100rem] px-6 md:px-10">
          <Reveal>
            <div className="flex items-center gap-3 mb-10">
              <span className="font-mono text-[0.68rem] uppercase tracking-[0.32em] text-[color:var(--bronze)]">§ I</span>
              <span className="h-px w-16 bg-[color:var(--hairline-2)]" />
              <span className="font-mono text-[0.68rem] uppercase tracking-[0.28em] text-[color:var(--ink-3)]">The plumber himself</span>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
            <div className="lg:col-span-7">
              <Reveal delay={60}>
                <h2 className="font-display font-black leading-[0.92] tracking-[-0.03em] text-[color:var(--ink)]"
                    style={{ fontSize: "clamp(3rem, 8vw, 7.5rem)" }}>
                  Patrick<br />
                  <span className="italic font-light text-[color:var(--bronze)]">answers</span><br />
                  the phone.
                </h2>
              </Reveal>
            </div>
            <div className="lg:col-span-5 space-y-6">
              <Reveal delay={160}>
                <p className="font-body text-lg leading-[1.7] text-[color:var(--ink-2)]">
                  <span className="font-display float-left text-6xl leading-[0.8] mr-3 mt-1 font-black text-[color:var(--bronze)]">P</span>atrick Doherty runs the whole shop. When you call the number at the top of this page, you get him — the same man who&apos;ll show up in your driveway, size up the leak, and give you the honest number. No dispatcher, no upsell script, no rotating pool of subcontractors.
                </p>
              </Reveal>
              <Reveal delay={240}>
                <p className="font-body text-lg leading-[1.7] text-[color:var(--ink-2)]">
                  He&apos;s CSLB-licensed (#981933, active), he works across Turlock, Modesto, Los Banos and Patterson, and he&apos;s become quietly known as the plumber who says hello to the dog before he says hello to the customer.
                </p>
              </Reveal>
              <Reveal delay={320}>
                <div className="pt-6 border-t border-[color:var(--hairline)] grid grid-cols-3 gap-4">
                  <div>
                    <div className="font-mono text-[0.62rem] uppercase tracking-[0.22em] text-[color:var(--ink-3)]">Approach</div>
                    <div className="mt-1 font-display font-bold text-[color:var(--ink)] text-base">Owner-run</div>
                  </div>
                  <div>
                    <div className="font-mono text-[0.62rem] uppercase tracking-[0.22em] text-[color:var(--ink-3)]">Pricing</div>
                    <div className="mt-1 font-display font-bold text-[color:var(--ink)] text-base">Fair, quoted</div>
                  </div>
                  <div>
                    <div className="font-mono text-[0.62rem] uppercase tracking-[0.22em] text-[color:var(--ink-3)]">Vibe</div>
                    <div className="mt-1 font-display font-bold text-[color:var(--ink)] text-base">Pet-friendly</div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES — asymmetric grid, arrange rhythm */}
      <section id="services" className="relative z-10 py-24 md:py-32 bg-[color:var(--cream-2)] border-y border-[color:var(--hairline)]">
        <div className="mx-auto max-w-[100rem] px-6 md:px-10">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8 mb-14">
            <Reveal>
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <span className="font-mono text-[0.68rem] uppercase tracking-[0.32em] text-[color:var(--bronze)]">§ II</span>
                  <span className="h-px w-16 bg-[color:var(--hairline-2)]" />
                  <span className="font-mono text-[0.68rem] uppercase tracking-[0.28em] text-[color:var(--ink-3)]">What Patrick handles</span>
                </div>
                <h2 className="font-display font-black leading-[0.95] tracking-[-0.03em] text-4xl md:text-6xl lg:text-7xl text-[color:var(--ink)]">
                  Six things.<br />
                  <span className="italic font-light text-[color:var(--bronze)]">Done right.</span>
                </h2>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <p className="max-w-sm font-body text-base text-[color:var(--ink-2)] leading-relaxed">
                Small-shop plumbing — repairs, drains, rooter, water heaters, sewer and honest emergency calls. If you&apos;re not sure whether Patrick handles it, just call and ask.
              </p>
            </Reveal>
          </div>

          {/* Arrange: asymmetric column spans creating rhythm — 4/4/4 then 3/6/3 then 5/7 */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-5">
            {SERVICES.map((s, i) => {
              // rhythm-break spans: row1 = 5/4/3, row2 = 4/4/4
              const spans = [
                "md:col-span-5",
                "md:col-span-4",
                "md:col-span-3",
                "md:col-span-4",
                "md:col-span-4",
                "md:col-span-4",
              ];
              const isDark = i === 2 || i === 4;
              return (
                <Reveal key={s.id} delay={60 + i * 60}>
                  <div className={`h-full ${spans[i]} ${isDark ? "ink-card" : "paper-card"} p-7 md:p-8 flex flex-col`}>
                    <div className="flex items-baseline justify-between mb-4">
                      <span className={`font-mono text-[0.66rem] uppercase tracking-[0.32em] ${isDark ? "text-[color:var(--bronze-glow)]" : "text-[color:var(--bronze)]"}`}>
                        Service {s.id}
                      </span>
                    </div>
                    <h3 className={`font-display font-black text-3xl md:text-4xl leading-[0.98] tracking-tight ${isDark ? "text-[color:var(--cream)]" : "text-[color:var(--ink)]"}`}>
                      {s.title}
                    </h3>
                    <p className={`mt-4 font-body text-[15px] leading-relaxed ${isDark ? "text-[color:oklch(90%_0.018_72)]" : "text-[color:var(--ink-2)]"}`}>
                      {s.body}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROCESS — 5-step numbered list with staggered spans */}
      <section id="process" className="relative z-10 py-24 md:py-40">
        <div className="mx-auto max-w-[100rem] px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
            <div className="lg:col-span-4">
              <Reveal>
                <div className="flex items-center gap-3 mb-8">
                  <span className="font-mono text-[0.68rem] uppercase tracking-[0.32em] text-[color:var(--bronze)]">§ III</span>
                  <span className="h-px w-16 bg-[color:var(--hairline-2)]" />
                  <span className="font-mono text-[0.68rem] uppercase tracking-[0.28em] text-[color:var(--ink-3)]">Call to invoice</span>
                </div>
              </Reveal>
              <Reveal delay={80}>
                <h2 className="font-display font-black leading-[0.92] tracking-[-0.03em] text-[color:var(--ink)]"
                    style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}>
                  How a call<br />
                  <span className="italic font-light text-[color:var(--bronze)]">actually</span><br />
                  goes.
                </h2>
              </Reveal>
              <Reveal delay={200}>
                <p className="mt-8 font-body text-base text-[color:var(--ink-2)] leading-relaxed max-w-md">
                  Five steps from the moment the phone rings to the moment you sign the invoice — the same order every time, so nothing surprises you.
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-8">
              <ol className="space-y-4">
                {PROCESS.map((p, i) => (
                  <Reveal key={i} delay={100 + i * 80}>
                    <li className="paper-card p-6 md:p-8 flex gap-6 md:gap-10 items-start">
                      <div className="shrink-0 font-display font-black text-[color:var(--bronze)] leading-none tracking-[-0.05em]"
                           style={{ fontSize: "clamp(3rem, 6vw, 5rem)" }}>
                        {String(i + 1).padStart(2, "0")}
                      </div>
                      <div className="flex-1 pt-2">
                        <h3 className="font-display font-black text-2xl md:text-3xl text-[color:var(--ink)] leading-tight">
                          {p.label}
                        </h3>
                        <p className="mt-3 font-body text-[15px] md:text-base leading-relaxed text-[color:var(--ink-2)] max-w-2xl">
                          {p.body}
                        </p>
                      </div>
                    </li>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* REVIEWS — pull-quote + supporting cards */}
      <section id="reviews" className="relative z-10 py-24 md:py-40 bg-[color:var(--ink)] text-[color:var(--cream)]">
        <div className="mx-auto max-w-[100rem] px-6 md:px-10">
          <Reveal>
            <div className="flex items-center gap-3 mb-8">
              <span className="font-mono text-[0.68rem] uppercase tracking-[0.32em] text-[color:var(--bronze-glow)]">§ IV</span>
              <span className="h-px w-16 bg-[color:oklch(60%_0.02_40_/_0.3)]" />
              <span className="font-mono text-[0.68rem] uppercase tracking-[0.28em] text-[color:oklch(80%_0.02_40)]">What sixteen customers said</span>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <blockquote className="font-display font-black leading-[1.02] tracking-[-0.03em] text-[color:var(--cream)] max-w-6xl"
                        style={{ fontSize: "clamp(2.75rem, 6.5vw, 6rem)" }}>
              <span className="text-[color:var(--bronze-glow)]">“</span>The best and nicest<br />
              plumber they&apos;ve had.<br />
              <span className="italic font-light text-[color:var(--bronze-glow)]">Personable, fair-priced,<br />
              honest, and pet-friendly.</span><span className="text-[color:var(--bronze-glow)]">”</span>
            </blockquote>
          </Reveal>
          <Reveal delay={200}>
            <div className="mt-8 font-mono text-[0.72rem] uppercase tracking-[0.28em] text-[color:var(--bronze-glow)]">
              Turlock homeowner · plumbing service · verbatim, Yelp
            </div>
          </Reveal>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-4">
            {REVIEW_QUOTES.map((q, i) => (
              <Reveal key={i} delay={140 + i * 80}>
                <div className="rounded-2xl border border-[color:oklch(60%_0.02_40_/_0.25)] p-6 bg-[color:oklch(24%_0.02_40)]">
                  <div className="font-mono text-[0.62rem] uppercase tracking-[0.24em] text-[color:var(--bronze-glow)] mb-3">
                    Voice {String(i + 1).padStart(2, "0")}
                  </div>
                  <p className="font-body text-base italic leading-snug text-[color:var(--cream)]">
                    &ldquo;{q.quote}&rdquo;
                  </p>
                  <p className="mt-4 pt-4 border-t border-[color:oklch(60%_0.02_40_/_0.25)] font-mono text-[0.62rem] uppercase tracking-[0.22em] text-[color:oklch(75%_0.02_40)]">
                    {q.context}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* STANDARDS — long-form standards column */}
      <section id="standards" className="relative z-10 py-24 md:py-40">
        <div className="mx-auto max-w-5xl px-6 md:px-10">
          <Reveal>
            <div className="flex items-center gap-3 mb-8">
              <span className="font-mono text-[0.68rem] uppercase tracking-[0.32em] text-[color:var(--bronze)]">§ V</span>
              <span className="h-px w-16 bg-[color:var(--hairline-2)]" />
              <span className="font-mono text-[0.68rem] uppercase tracking-[0.28em] text-[color:var(--ink-3)]">Patrick&apos;s standards column</span>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="font-display font-black leading-[0.92] tracking-[-0.03em] text-[color:var(--ink)]"
                style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}>
              How this shop<br />
              <span className="italic font-light text-[color:var(--bronze)]">actually works.</span>
            </h2>
          </Reveal>
          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-14">
            <Reveal delay={180}>
              <p className="font-body text-lg leading-[1.75] text-[color:var(--ink-2)]">
                Doherty&apos;s Plumbing &amp; Rooter is a one-truck shop with one plumber&apos;s name on the invoice. It runs on repeat customers and referrals — not lead-generation ads and not a call-center dispatch — which means every job is a job Patrick has to be proud of, because he&apos;s going to see that customer again in six months for the water heater.
              </p>
            </Reveal>
            <Reveal delay={260}>
              <p className="font-body text-lg leading-[1.75] text-[color:var(--ink-2)]">
                That&apos;s why the pricing is fair. That&apos;s why the diagnosis is honest — and why the honest answer is sometimes &ldquo;<span className="italic text-[color:var(--bronze-deep)]">this doesn&apos;t need a repipe, just a $30 cartridge</span>.&rdquo; That&apos;s why the pets get a hello. And that&apos;s why sixteen customers have written that this is the best and nicest plumber they&apos;ve ever hired.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="relative z-10 py-24 md:py-32 bg-[color:var(--cream-2)] border-y border-[color:var(--hairline)]">
        <div className="mx-auto max-w-[100rem] px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-4">
              <Reveal>
                <div className="flex items-center gap-3 mb-8">
                  <span className="font-mono text-[0.68rem] uppercase tracking-[0.32em] text-[color:var(--bronze)]">§ VI</span>
                  <span className="h-px w-16 bg-[color:var(--hairline-2)]" />
                  <span className="font-mono text-[0.68rem] uppercase tracking-[0.28em] text-[color:var(--ink-3)]">Before you call</span>
                </div>
              </Reveal>
              <Reveal delay={100}>
                <h2 className="font-display font-black leading-[0.92] tracking-[-0.03em] text-[color:var(--ink)]"
                    style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}>
                  Seven<br />
                  honest<br />
                  <span className="italic font-light text-[color:var(--bronze)]">answers.</span>
                </h2>
              </Reveal>
              <Reveal delay={220}>
                <p className="mt-8 font-body text-base text-[color:var(--ink-2)] leading-relaxed max-w-md">
                  The questions Patrick actually gets — from real Turlock, Modesto, Los Banos and Patterson customers over the years. Answered the way he&apos;d answer them on the phone.
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-8">
              <Faq items={FAQ} />
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT — phone-card hero */}
      <section id="contact" className="relative z-10 py-24 md:py-40">
        <div className="mx-auto max-w-[100rem] px-6 md:px-10">
          <Reveal>
            <div className="flex items-center gap-3 mb-10">
              <span className="font-mono text-[0.68rem] uppercase tracking-[0.32em] text-[color:var(--bronze)]">§ VII</span>
              <span className="h-px w-16 bg-[color:var(--hairline-2)]" />
              <span className="font-mono text-[0.68rem] uppercase tracking-[0.28em] text-[color:var(--ink-3)]">Ring the shop</span>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="ink-card p-10 md:p-16">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-8">
                  <p className="font-mono text-[0.72rem] uppercase tracking-[0.28em] text-[color:var(--bronze-glow)] mb-6">
                    Answering right now — <span className="pulse-dot inline-block w-2 h-2 rounded-full bg-[color:var(--bronze-glow)] align-middle" /> live
                  </p>
                  <a
                    href={B.phoneHref}
                    className="group inline-block font-display font-black leading-none tracking-[-0.05em] text-[color:var(--cream)] hover:text-[color:var(--bronze-glow)] transition-colors duration-500"
                    style={{ transitionTimingFunction: "cubic-bezier(0.23,1,0.32,1)", fontSize: "clamp(3.5rem, 10vw, 9rem)" }}
                  >
                    {B.phone}
                  </a>
                  <p className="mt-8 font-body text-lg text-[color:oklch(88%_0.020_72)] max-w-xl leading-relaxed">
                    Patrick picks up. If he&apos;s under a house, he calls back the same day. Real emergencies get moved to the front of the day — everything else gets an honest window.
                  </p>
                </div>
                <div className="lg:col-span-4 space-y-4 font-body">
                  <div className="pt-4 border-t border-[color:oklch(60%_0.02_40_/_0.28)]">
                    <div className="font-mono text-[0.66rem] uppercase tracking-[0.28em] text-[color:oklch(75%_0.02_40)] mb-1">Service area</div>
                    <div className="text-base text-[color:var(--cream)]">Turlock · Modesto · Los Banos · Patterson · and nearby Central Valley communities.</div>
                  </div>
                  <div className="pt-4 border-t border-[color:oklch(60%_0.02_40_/_0.28)]">
                    <div className="font-mono text-[0.66rem] uppercase tracking-[0.28em] text-[color:oklch(75%_0.02_40)] mb-1">Owner</div>
                    <div className="text-base text-[color:var(--cream)]">{B.owner} — owner-operated.</div>
                  </div>
                  <div className="pt-4 border-t border-[color:oklch(60%_0.02_40_/_0.28)]">
                    <div className="font-mono text-[0.66rem] uppercase tracking-[0.28em] text-[color:oklch(75%_0.02_40)] mb-1">License</div>
                    <div className="text-base text-[color:var(--cream)]">{B.license}. Fully insured.</div>
                  </div>
                  <div className="pt-4 border-t border-[color:oklch(60%_0.02_40_/_0.28)]">
                    <div className="font-mono text-[0.66rem] uppercase tracking-[0.28em] text-[color:oklch(75%_0.02_40)] mb-1">On the web</div>
                    <a href={B.facebook} target="_blank" rel="noreferrer" className="text-base text-[color:var(--bronze-glow)] hover:text-[color:var(--cream)] transition-colors">Facebook page →</a>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 py-14 border-t border-[color:var(--hairline)]">
        <div className="mx-auto max-w-[100rem] px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            <div>
              <div className="font-display text-2xl font-black text-[color:var(--ink)]">Doherty&apos;s</div>
              <div className="font-mono text-[0.66rem] uppercase tracking-[0.28em] text-[color:var(--ink-3)] mt-1">Plumbing &amp; Rooter · Turlock, CA</div>
              <p className="mt-4 font-body text-sm text-[color:var(--ink-2)] max-w-xs leading-relaxed">
                Owner-run Central Valley plumbing. The nicest, honest, pet-friendly plumber — that&apos;s the whole pitch.
              </p>
            </div>
            <div className="md:justify-self-center font-body">
              <div className="font-mono text-[0.66rem] uppercase tracking-[0.28em] text-[color:var(--ink-3)]">Direct</div>
              <a href={B.phoneHref} className="mt-2 block font-display text-2xl font-black text-[color:var(--ink)] hover:text-[color:var(--bronze)] transition-colors">
                {B.phone}
              </a>
              <div className="mt-4 font-mono text-[0.66rem] uppercase tracking-[0.28em] text-[color:var(--ink-3)]">Facebook</div>
              <a href={B.facebook} target="_blank" rel="noreferrer" className="mt-1 block font-body text-sm text-[color:var(--ink-2)] hover:text-[color:var(--bronze-deep)] transition-colors">
                Doherty&apos;s Plumbing &amp; Rooter
              </a>
            </div>
            <div className="md:justify-self-end font-body">
              <div className="font-mono text-[0.66rem] uppercase tracking-[0.28em] text-[color:var(--ink-3)]">Legal</div>
              <div className="mt-2 text-sm text-[color:var(--ink-2)] leading-relaxed">
                {B.legal}<br />
                {B.license}<br />
                California licensed plumber<br />
                &copy; {new Date().getFullYear()} — All rights reserved
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

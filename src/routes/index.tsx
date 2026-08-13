import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Reveal } from "@/components/Reveal";
import heroExterior from "@/assets/hero-exterior.jpg";
import hallway from "@/assets/hallway.jpg";
import roomDouble from "@/assets/room-double.jpg";
import roomSingle from "@/assets/room-single.jpg";
import breakfastImg from "@/assets/breakfast.jpg";
import dining from "@/assets/dining.jpg";
import street from "@/assets/street.jpg";
import garden from "@/assets/garden.jpg";

const TEL = "+447442501315";
const WHATSAPP = "https://wa.me/447442501315";
const EMAIL = "sjguesthouselondon@yahoo.com";
const DIRECTIONS =
  "https://www.google.com/maps/dir/?api=1&destination=48+Breakspears+Road+Brockley+London+SE4+1UL";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "St James' Guest House — Victorian B&B in Brockley, London SE4" },
      {
        name: "description",
        content:
          "Family-run Victorian guest house in Brockley, South East London. Continental breakfast, Wi-Fi and free parking, 500m from Brockley Station. Book direct.",
      },
      { property: "og:title", content: "St James' Guest House — Brockley, London" },
      {
        property: "og:description",
        content:
          "A welcoming family-run Victorian guest house in a quiet Brockley conservation street, minutes from central London.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BedAndBreakfast",
          name: "St James' Guest House",
          description:
            "Family-run Victorian bed and breakfast in the Brockley Conservation Area, South East London, established 2005.",
          address: {
            "@type": "PostalAddress",
            streetAddress: "48 Breakspears Road",
            addressLocality: "Brockley, London",
            postalCode: "SE4 1UL",
            addressCountry: "GB",
          },
          telephone: "+44 7442 501315",
          email: EMAIL,
          url: "https://sjguesthouse.co.uk",
          amenityFeature: [
            { "@type": "LocationFeatureSpecification", name: "Free Wi-Fi", value: true },
            { "@type": "LocationFeatureSpecification", name: "Continental breakfast", value: true },
            { "@type": "LocationFeatureSpecification", name: "Free parking", value: true },
          ],
          checkinTime: "14:00",
          checkoutTime: "11:00",
        }),
      },
    ],
  }),
});

const NAV = [
  { label: "Home", href: "#top" },
  { label: "Rooms", href: "#rooms" },
  { label: "Facilities", href: "#why" },
  { label: "Breakfast", href: "#breakfast" },
  { label: "Location", href: "#location" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

function Home() {
  return (
    <div id="top" className="bg-background text-foreground">
      <SiteHeader />
      <main>
        <Hero />
        <TrustStrip />
        <Introduction />
        <GuestHouse />
        <Rooms />
        <Breakfast />
        <WhyStay />
        <LocationSection />
        <Reviews />
        <Gallery />
        <BookingCta />
      </main>
      <SiteFooter />
      <MobileBar />
    </div>
  );
}

/* ---------------- Header ---------------- */

function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/95 backdrop-blur-sm border-b border-border py-3"
          : "bg-transparent py-6"
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 md:px-10">
        <a
          href="#top"
          className={`font-serif text-lg leading-none tracking-tight transition-colors md:text-xl ${
            scrolled ? "text-foreground" : "text-primary-foreground"
          }`}
        >
          St James&rsquo; Guest House
          <span
            className={`eyebrow mt-1 block text-[0.55rem] opacity-70 ${
              scrolled ? "text-muted-foreground" : "text-primary-foreground"
            }`}
          >
            Brockley · London
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {NAV.slice(1, 6).map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`eyebrow transition-opacity hover:opacity-60 ${
                scrolled ? "text-foreground" : "text-primary-foreground"
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
            href={`tel:${TEL}`}
            className={`border px-5 py-2.5 eyebrow transition-colors ${
              scrolled
                ? "border-foreground text-foreground hover:bg-foreground hover:text-primary-foreground"
                : "border-primary-foreground/70 text-primary-foreground hover:bg-primary-foreground hover:text-foreground"
            }`}
          >
            Check availability
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle menu"
          className={`eyebrow lg:hidden ${scrolled ? "text-foreground" : "text-primary-foreground"}`}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav
          className="border-t border-border bg-background px-5 py-6 lg:hidden"
          aria-label="Mobile"
        >
          <ul className="space-y-4">
            {NAV.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="font-serif text-2xl text-foreground"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

/* ---------------- Hero ---------------- */

function Hero() {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const onScroll = () => setOffset(Math.min(window.scrollY, 700) * 0.18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="relative isolate flex min-h-[92svh] items-end overflow-hidden">
      <img
        src={heroExterior}
        alt="The Victorian brick frontage of St James' Guest House on a quiet, tree-lined street in Brockley, London"
        width={1920}
        height={1280}
        className="absolute inset-0 -z-10 h-[115%] w-full object-cover"
        style={{ transform: `translateY(${-offset}px)` }}
      />
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(to top, oklch(0.2 0.008 60 / 0.88) 0%, oklch(0.2 0.008 60 / 0.45) 45%, oklch(0.2 0.008 60 / 0.35) 100%)",
        }}
      />

      <div className="mx-auto w-full max-w-[1400px] px-5 pb-16 pt-32 md:px-10 md:pb-24">
        <Reveal>
          <p className="eyebrow text-primary-foreground/80">Brockley · London</p>
          <h1 className="mt-6 max-w-4xl font-serif text-[2.6rem] leading-[1.05] text-primary-foreground sm:text-6xl lg:text-7xl">
            St James&rsquo; Guest House
          </h1>
          <p className="mt-5 max-w-2xl font-serif text-xl italic text-primary-foreground/90 sm:text-2xl">
            A welcoming Victorian guest house in Brockley, London
          </p>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-primary-foreground/75 sm:text-base">
            Family-run accommodation in a quiet residential setting, with convenient connections
            into London.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={`tel:${TEL}`}
              className="bg-primary-foreground px-8 py-4 text-center eyebrow text-foreground transition-colors hover:bg-accent"
            >
              Check availability
            </a>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="border border-primary-foreground/60 px-8 py-4 text-center eyebrow text-primary-foreground transition-colors hover:bg-primary-foreground hover:text-foreground"
            >
              WhatsApp us
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Trust strip ---------------- */

const TRUST = [
  "Family-run since 2005",
  "Strong guest reviews",
  "Free Wi-Fi",
  "Free parking",
  "Continental breakfast",
];

function TrustStrip() {
  return (
    <section className="border-b border-border bg-secondary" aria-label="At a glance">
      <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-x-6 gap-y-5 px-5 py-8 md:grid-cols-5 md:px-10 md:py-7">
        {TRUST.map((item, i) => (
          <Reveal key={item} delay={i * 70} className="flex items-center gap-3">
            <span className="h-px w-5 shrink-0 bg-accent" aria-hidden />
            <span className="eyebrow text-muted-foreground">{item}</span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Introduction ---------------- */

function Introduction() {
  return (
    <section className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32" id="about">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal className="order-2 lg:order-1">
          <ImageFrame
            src={hallway}
            width={1280}
            height={1600}
            alt="Original tiled hallway and wooden staircase inside the Victorian guest house"
            ratio="aspect-[4/5]"
          />
        </Reveal>

        <Reveal delay={120} className="order-1 lg:order-2">
          <p className="eyebrow text-accent">The house</p>
          <h2 className="mt-6 max-w-md font-serif text-4xl leading-[1.1] sm:text-5xl">
            A quieter way to stay in London.
          </h2>
          <div className="mt-7 max-w-lg space-y-5 text-base leading-relaxed text-muted-foreground">
            <p>
              St James&rsquo; Guest House is a family-run bed &amp; breakfast on a quiet residential
              street in the heart of the Brockley Conservation Area — a more personal alternative to
              a conventional London hotel.
            </p>
            <p>
              The house has welcomed guests since 2005. Behind the Victorian frontage it is simple,
              homely and well kept, with breakfast served each morning in the dining room and the
              rest of London a short train ride away.
            </p>
          </div>
          <a
            href="#guest-house"
            className="mt-9 inline-flex items-center gap-3 border-b border-foreground pb-1 eyebrow transition-colors hover:border-accent hover:text-accent"
          >
            Discover St James&rsquo; <span aria-hidden>&rarr;</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- The guest house ---------------- */

function GuestHouse() {
  return (
    <section id="guest-house" className="bg-secondary py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-accent">Since 2005</p>
          <h2 className="mt-6 font-serif text-4xl leading-[1.1] sm:text-5xl">
            A guest house with character.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
            A Victorian house kept as a home rather than a hotel: high ceilings, bay windows, a
            dining room laid for breakfast, and hosts who have been doing this for twenty years.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:mt-20 md:grid-cols-12 md:gap-8">
          <Reveal className="md:col-span-7">
            <ImageFrame
              src={dining}
              width={1600}
              height={1104}
              alt="The guest house dining room with tables laid for breakfast beside a bay window"
              ratio="aspect-[4/3]"
              caption="The dining room"
            />
          </Reveal>
          <Reveal delay={120} className="md:col-span-5 md:pt-16">
            <ImageFrame
              src={garden}
              width={1600}
              height={1104}
              alt="The quiet walled back garden of the Victorian guest house"
              ratio="aspect-[3/4]"
              caption="The garden"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Rooms ---------------- */

const ROOMS = [
  {
    name: "Single Room",
    image: roomSingle,
    price: "£65",
    note: "per room, per night — direct booking rate",
    detail:
      "A single room with shared bathroom, for one guest. Wash basin in the room, flat screen TV and gas central heating.",
    amenities: ["Maximum 1 guest", "Shared bathroom", "Wash basin in room", "Flat screen TV"],
  },
  {
    name: "Double Room",
    image: roomDouble,
    price: "£90",
    note: "per room, per night — direct booking rate",
    detail:
      "A double room with its own toilet and a shared shower, for up to two guests. Wash basin in the room, flat screen TV and gas central heating.",
    amenities: ["Maximum 2 guests", "Toilet in room, shared shower", "Wash basin in room", "Flat screen TV"],
  },
];

function Rooms() {
  return (
    <section id="rooms" className="py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-accent">Rooms</p>
          <h2 className="mt-6 font-serif text-4xl leading-[1.1] sm:text-5xl">
            Two room types. Both simple, both well kept.
          </h2>
        </Reveal>

        <div className="mt-14 space-y-16 md:mt-20 md:space-y-24">
          {ROOMS.map((room, i) => (
            <Reveal key={room.name}>
              <article
                className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-16 ${
                  i % 2 === 1 ? "lg:[&>figure]:order-2" : ""
                }`}
              >
                <ImageFrame
                  src={room.image}
                  width={1600}
                  height={1104}
                  alt={`${room.name} at St James' Guest House, Brockley`}
                  ratio="aspect-[3/2]"
                />
                <div>
                  <h3 className="font-serif text-3xl sm:text-4xl">{room.name}</h3>
                  <p className="mt-3 font-serif text-2xl text-accent">
                    {room.price}{" "}
                    <span className="font-sans text-xs tracking-wide text-muted-foreground">
                      {room.note}
                    </span>
                  </p>
                  <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
                    {room.detail}
                  </p>
                  <ul className="mt-7 grid max-w-md gap-y-3 border-t border-border pt-6 sm:grid-cols-2">
                    {room.amenities.map((a) => (
                      <li key={a} className="text-sm text-muted-foreground">
                        {a}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <a
                      href={`tel:${TEL}`}
                      className="bg-foreground px-7 py-3.5 eyebrow text-primary-foreground transition-colors hover:bg-clay"
                    >
                      View rooms
                    </a>
                    <a
                      href={WHATSAPP}
                      target="_blank"
                      rel="noreferrer"
                      className="border border-foreground px-7 py-3.5 eyebrow transition-colors hover:bg-foreground hover:text-primary-foreground"
                    >
                      WhatsApp us
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 border-t border-border pt-6">
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Check-in from 2.00pm until midnight; check-out by 11.00am. Luggage can be held before
            check-in and after check-out at no charge. The house operates a strictly no-smoking
            policy.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Breakfast ---------------- */

function Breakfast() {
  return (
    <section id="breakfast" className="relative isolate overflow-hidden bg-charcoal">
      <img
        src={breakfastImg}
        alt="Continental breakfast of croissants, cereals, fruit, toast and coffee laid on a table in the dining room"
        width={1600}
        height={1104}
        loading="lazy"
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-45"
      />
      <div className="mx-auto max-w-[1400px] px-5 py-28 md:px-10 md:py-40">
        <Reveal className="max-w-xl">
          <p className="eyebrow text-primary-foreground/70">Breakfast</p>
          <h2 className="mt-6 font-serif text-4xl leading-[1.1] text-primary-foreground sm:text-5xl">
            Start the day well.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-primary-foreground/80">
            Continental breakfast is served in the dining room and is included for staying guests —
            no charge, no add-ons.
          </p>
          <dl className="mt-10 space-y-4 border-t border-primary-foreground/20 pt-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <dt className="eyebrow text-primary-foreground/70">Monday to Friday</dt>
              <dd className="font-serif text-2xl text-primary-foreground">7.00am — 8.45am</dd>
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <dt className="eyebrow text-primary-foreground/70">
                Saturday, Sunday &amp; Bank Holidays
              </dt>
              <dd className="font-serif text-2xl text-primary-foreground">8.00am — 9.45am</dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Why stay ---------------- */

const WHY = [
  {
    title: "Quiet Brockley location",
    body: "A residential street in the Brockley Conservation Area, away from the intensity of central London.",
  },
  {
    title: "Connected to London",
    body: "Zone 2, and 500 metres from Brockley Station for National Rail and London Overground services.",
  },
  {
    title: "Family-run",
    body: "Personal hospitality from an independent guest house, established on 1 January 2005.",
  },
  {
    title: "Breakfast included",
    body: "Continental breakfast served in the dining room, with no charge for staying guests.",
  },
  {
    title: "Free parking",
    body: "A practical advantage in London for guests arriving by car.",
  },
  {
    title: "In-room comforts",
    body: "Flat screen TV, wash basin, towels, gas central heating and free Wi-Fi in every room.",
  },
];

function WhyStay() {
  return (
    <section id="why" className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
      <Reveal className="max-w-2xl">
        <p className="eyebrow text-accent">Why stay here</p>
        <h2 className="mt-6 font-serif text-4xl leading-[1.1] sm:text-5xl">
          The practical reasons guests come back.
        </h2>
      </Reveal>

      <div className="mt-14 grid gap-x-12 gap-y-10 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
        {WHY.map((item, i) => (
          <Reveal key={item.title} delay={i * 60} className="border-t border-border pt-6">
            <h3 className="font-serif text-2xl">{item.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Location ---------------- */

const STATIONS = [
  { name: "Brockley Station", detail: "National Rail & London Overground", distance: "500m" },
  { name: "St John's Station", detail: "National Rail", distance: "500m" },
  { name: "New Cross Station", detail: "National Rail & Overground", distance: "800m" },
  { name: "Elverson Road", detail: "DLR", distance: "800m" },
  { name: "Lewisham Station", detail: "National Rail & DLR", distance: "900m" },
  { name: "Crofton Park", detail: "Blackfriars, Victoria, St Pancras", distance: "900m" },
];

const JOURNEYS = [
  { place: "London Bridge", time: "9 min" },
  { place: "Canada Water", time: "10 min" },
  { place: "Waterloo East & Victoria", time: "14 min" },
  { place: "Charing Cross / Cannon Street", time: "20 min" },
  { place: "Highbury & Islington", time: "32 min" },
  { place: "Gatwick Airport", time: "45 min" },
];

function LocationSection() {
  return (
    <section id="location" className="bg-secondary py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="eyebrow text-accent">Location</p>
            <h2 className="mt-6 max-w-md font-serif text-4xl leading-[1.1] sm:text-5xl">
              London is closer than it feels.
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground">
              48 Breakspears Road sits in Zone 2, a short walk from Brockley Station. Goldsmiths,
              University of London is a mile away; Cutty Sark in Greenwich, 1.5 miles.
            </p>

            <ul className="mt-10 divide-y divide-border border-y border-border">
              {STATIONS.map((s) => (
                <li key={s.name} className="flex items-baseline justify-between gap-4 py-3.5">
                  <span>
                    <span className="text-sm font-medium">{s.name}</span>
                    <span className="block text-xs text-muted-foreground">{s.detail}</span>
                  </span>
                  <span className="font-serif text-lg text-accent">{s.distance}</span>
                </li>
              ))}
            </ul>

            <a
              href={DIRECTIONS}
              target="_blank"
              rel="noreferrer"
              className="mt-10 inline-block bg-foreground px-8 py-4 eyebrow text-primary-foreground transition-colors hover:bg-clay"
            >
              Get directions
            </a>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative isolate overflow-hidden bg-charcoal">
              <img
                src={street}
                alt="A quiet, tree-lined Victorian street in the Brockley Conservation Area, London SE4"
                width={1600}
                height={1104}
                loading="lazy"
                className="h-72 w-full object-cover opacity-70 md:h-96"
              />
              <div className="absolute left-0 top-0 p-6">
                <span className="eyebrow bg-background px-3 py-2">48 Breakspears Road · SE4 1UL</span>
              </div>
            </div>

            <ul className="mt-8 grid grid-cols-1 gap-x-10 sm:grid-cols-2">
              {JOURNEYS.map((j) => (
                <li
                  key={j.place}
                  className="flex items-baseline justify-between gap-3 border-b border-border py-3.5"
                >
                  <span className="text-sm text-muted-foreground">{j.place}</span>
                  <span className="font-serif text-xl">{j.time}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-muted-foreground">
              Journey times as published by St James&rsquo; Guest House, from nearby stations.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Reviews ---------------- */

const REVIEW_THEMES = [
  { theme: "Friendly hosts", note: "Placeholder — to be replaced with a verified guest review." },
  { theme: "Cleanliness", note: "Placeholder — to be replaced with a verified guest review." },
  { theme: "Breakfast", note: "Placeholder — to be replaced with a verified guest review." },
  {
    theme: "Quiet location & transport",
    note: "Placeholder — to be replaced with a verified guest review.",
  },
];

function Reviews() {
  return (
    <section className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
      <Reveal className="max-w-2xl">
        <p className="eyebrow text-accent">Guest reviews</p>
        <h2 className="mt-6 font-serif text-4xl leading-[1.1] sm:text-5xl">
          What guests mention most.
        </h2>
        <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
          Recurring themes from the guest house&rsquo;s existing reviews. Quotations below are
          placeholders — real review excerpts to be added from verified platforms before launch.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-8 md:grid-cols-2">
        {REVIEW_THEMES.map((r, i) => (
          <Reveal key={r.theme} delay={i * 80} className="border-t border-border pt-7">
            <blockquote className="font-serif text-2xl italic leading-snug text-foreground/85">
              &ldquo;{r.theme}&rdquo;
            </blockquote>
            <p className="mt-4 eyebrow text-muted-foreground">{r.note}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Gallery ---------------- */

const GALLERY = [
  { src: heroExterior, alt: "Victorian frontage of the guest house in Brockley", span: "md:col-span-7" },
  { src: hallway, alt: "Tiled Victorian entrance hallway and staircase", span: "md:col-span-5" },
  { src: roomDouble, alt: "Double room with wash basin and flat screen TV", span: "md:col-span-5" },
  { src: dining, alt: "Dining room laid for continental breakfast", span: "md:col-span-7" },
  { src: garden, alt: "Walled garden behind the guest house", span: "md:col-span-6" },
  { src: street, alt: "Tree-lined street in the Brockley Conservation Area", span: "md:col-span-6" },
];

function Gallery() {
  return (
    <section id="gallery" className="bg-secondary py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-accent">Gallery</p>
          <h2 className="mt-6 font-serif text-4xl leading-[1.1] sm:text-5xl">
            See the house before you arrive.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-12">
          {GALLERY.map((img, i) => (
            <Reveal key={img.alt} delay={(i % 2) * 90} className={img.span}>
              <figure className="group relative overflow-hidden">
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="h-64 w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04] md:h-[26rem]"
                />
                <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-charcoal/80 to-transparent p-5 eyebrow text-primary-foreground opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  {img.alt}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Booking CTA ---------------- */

function BookingCta() {
  return (
    <section id="contact" className="bg-charcoal py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 text-center md:px-10">
        <Reveal>
          <p className="eyebrow text-primary-foreground/60">Direct booking</p>
          <h2 className="mx-auto mt-6 max-w-3xl font-serif text-4xl leading-[1.08] text-primary-foreground sm:text-6xl">
            Ready to stay in Brockley?
          </h2>
          <p className="mx-auto mt-5 max-w-md text-base text-primary-foreground/75">
            Check availability or get in touch directly.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={`tel:${TEL}`}
              className="bg-primary-foreground px-10 py-4 eyebrow text-foreground transition-colors hover:bg-accent"
            >
              Check availability
            </a>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="border border-primary-foreground/60 px-10 py-4 eyebrow text-primary-foreground transition-colors hover:bg-primary-foreground hover:text-foreground"
            >
              WhatsApp us
            </a>
          </div>
          <p className="mt-8 font-serif text-2xl text-primary-foreground/85">+44 7442 501315</p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Footer ---------------- */

function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background pb-28 pt-16 md:pb-16">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-5 md:grid-cols-3 md:px-10">
        <div>
          <p className="font-serif text-2xl">St James&rsquo; Guest House</p>
          <address className="mt-4 text-sm not-italic leading-relaxed text-muted-foreground">
            48 Breakspears Road
            <br />
            Brockley
            <br />
            London
            <br />
            SE4 1UL
          </address>
        </div>

        <div className="text-sm text-muted-foreground">
          <p className="eyebrow text-foreground">Contact</p>
          <ul className="mt-4 space-y-2">
            <li>
              <a href={`tel:${TEL}`} className="transition-colors hover:text-accent">
                +44 7442 501315
              </a>
            </li>
            <li>
              <a href="tel:+447553385129" className="transition-colors hover:text-accent">
                +44 7553 385129
              </a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`} className="transition-colors hover:text-accent">
                {EMAIL}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="eyebrow text-foreground">Explore</p>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm text-muted-foreground">
            {NAV.map((item) => (
              <li key={item.label}>
                <a href={item.href} className="transition-colors hover:text-accent">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-[1400px] border-t border-border px-5 pt-6 md:px-10">
        <p className="eyebrow text-muted-foreground">
          Family-run since 2005 · Brockley · London SE4
        </p>
      </div>
    </footer>
  );
}

/* ---------------- Mobile sticky bar ---------------- */

function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 border-t border-border bg-background md:hidden">
      <a href={`tel:${TEL}`} className="bg-foreground py-4 text-center eyebrow text-primary-foreground">
        Check availability
      </a>
      <a
        href={WHATSAPP}
        target="_blank"
        rel="noreferrer"
        className="py-4 text-center eyebrow text-foreground"
      >
        WhatsApp
      </a>
    </div>
  );
}

/* ---------------- Shared ---------------- */

function ImageFrame({
  src,
  alt,
  ratio,
  caption,
  width,
  height,
}: {
  src: string;
  alt: string;
  ratio: string;
  caption?: string;
  width: number;
  height: number;
}) {
  return (
    <figure className="group">
      <div className="overflow-hidden">
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          className={`w-full ${ratio} object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.03]`}
        />
      </div>
      {caption && (
        <figcaption className="mt-3 eyebrow text-muted-foreground">{caption}</figcaption>
      )}
    </figure>
  );
}

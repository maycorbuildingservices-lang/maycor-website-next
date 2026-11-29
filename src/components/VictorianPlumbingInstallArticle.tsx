import Image from "next/image";
import { WhatsAppLink } from "./WhatsAppLink";

/*
 * Victorian Plumbing page (2026-11-29), on the full-width brand-page template (bp-*).
 * Victorian Plumbing is a RETAILER, not a manufacturer, and does not install (its own help
 * centre says it offers no installation or removal). The page angle is therefore "you bought
 * the bathroom online, we fit it", with the full renovation around it.
 * Copy written fresh; do not paste paragraphs from the other brand pages.
 *
 * Proof job: shower room in a third-floor flat with no lift, SW8 (client README in
 * Clients and New Requests). Client name is never shown. Products checked 2026-11-29:
 * Arezzo is a Victorian Plumbing own brand (basin, tap, WC, sliding enclosure); the Toreno LED
 * mirror cabinet and the Berwick brown anti-slip floor tile are sold by Victorian Plumbing.
 * Monza vanity, Foundry accessories, Aurora tray and the wall tile are not credited to a retailer
 * on the page. Bristan Apelo valve = Bristan.
 * Job facts from the README: rotten subfloor under the old raised shower platform, concrete slab
 * below (no chasing), floating timber floor with a raised frame under the tray so the waste runs
 * above the slab, walls stripped and boarded, tanking in the shower area, deep window reveal
 * tiled, 60x60 tiles with ~20% allowance advised, ~3 weeks on site (18 Aug - 7 Sep 2026).
 *
 * Images: 16 real photos (12 after, 1 before, 3 during), none used elsewhere on the site
 * (the 7 /london gallery shots of this room were left out). Enhancement = enhance.py photo mode.
 * Brand facts checked 2026-11-29 (Wikipedia, victorianplumbingplc.com, LSE): started 2000 by
 * Mark Radcliffe from a website for his father's Victorian bathroom restoration business, in his
 * parents' shed on Merseyside; AIM listing June 2021; 25+ own brands incl. Arezzo, 100+ others.
 */

const PAGE_URL = "https://bathroom-renovations.maycor.co.uk/victorian-plumbing-bathroom-installation-london";
const IMG = "/images/victorian-plumbing";

const photo = {
  room: { src: `${IMG}/victorian-plumbing-bathroom-brushed-brass-london.jpg`, alt: "Shower room fitted with Victorian Plumbing products: Arezzo countertop basin, LED mirror cabinet, brass sliding shower and brushed brass towel rail" },
  basin: { src: `${IMG}/arezzo-countertop-basin-brushed-brass-tap.jpg`, alt: "Arezzo oval countertop basin with a tall brushed brass mixer tap, LED mirror cabinet and shower behind" },
  showerWc: { src: `${IMG}/arezzo-shower-enclosure-and-wc-under-window.jpg`, alt: "Arezzo sliding shower enclosure with brass frame and rainfall head beside a close-coupled WC under the window" },
  hallway: { src: `${IMG}/shower-room-from-the-hallway.jpg`, alt: "The finished shower room seen from the hallway of a third-floor flat" },
  after: { src: `${IMG}/shower-room-after-renovation-from-door.jpg`, alt: "After: the shower room from the door, beige stone-effect tiles, brass shower and Arezzo WC under the window" },
  before: { src: `${IMG}/shower-room-before-renovation-from-door.jpg`, alt: "Before: the same view from the door, with a raised shower platform and cracked floor tiles" },
  slider: { src: `${IMG}/brass-sliding-shower-door-and-vanity.jpg`, alt: "Brushed brass sliding shower door with the wall-hung vanity and door beyond" },
  vanityMirror: { src: `${IMG}/wall-hung-vanity-and-led-mirror-cabinet.jpg`, alt: "White wall-hung vanity with countertop basin under an illuminated mirror cabinet" },
  overview: { src: `${IMG}/shower-room-overview-brass-towel-rail.jpg`, alt: "Overview of the shower room with brushed brass towel rail, vanity, shower and WC" },
  tray: { src: `${IMG}/stone-shower-tray-and-sliding-enclosure.jpg`, alt: "Anti-slip stone shower tray inside the sliding enclosure, brass shower rail and concealed valve" },
  rail: { src: `${IMG}/toreno-brushed-brass-towel-rail-by-door.jpg`, alt: "Toreno brushed brass heated towel rail by the door, with brass towel ring and shelf" },
  vanityRail: { src: `${IMG}/vanity-mirror-cabinet-and-towel-rail.jpg`, alt: "Vanity unit, mirror cabinet and brushed brass towel rail seen from the shower" },
  basinUnit: { src: `${IMG}/arezzo-basin-on-white-vanity-unit.jpg`, alt: "Arezzo basin on a white wall-hung vanity unit with a lit mirror cabinet above" },
  rottenFloor: { src: `${IMG}/rotten-floor-under-old-shower-platform.jpg`, alt: "During strip-out: the rotten timber floor found under the old raised shower platform" },
  brick: { src: `${IMG}/walls-stripped-back-to-brick.jpg`, alt: "During strip-out: the walls taken back to the brick before new boarding" },
  boarded: { src: `${IMG}/walls-boarded-shower-tray-set-out.jpg`, alt: "Walls boarded and the new shower tray set out on the rebuilt floor, before tiling" },
};

const keyFacts = [
  ["2000", "Victorian Plumbing started online"],
  ["Retailer", "It sells bathrooms but does not fit them"],
  ["3rd floor", "No lift: everything carried up by hand"],
  ["≈3 weeks", "On site for our project"],
  ["Free", "Site visit and fixed quote"],
];

const range = [
  { name: "Own brands", what: "More than 25 ranges sold only on its website, Arezzo among them, mostly at affordable prices.", tag: "In our project" },
  { name: "Other brands", what: "Over 100 third-party makers sit alongside them, from Grohe and Hansgrohe to Roca.", tag: "" },
  { name: "Tiles", what: "Wall and floor tiles, including anti-slip porcelain such as the Berwick range.", tag: "In our project" },
  { name: "Mirrors and towel rails", what: "LED mirror cabinets and heated towel rails, for example the Toreno ranges.", tag: "In our project" },
  { name: "Delivery", what: "Delivered to your door, often in many boxes and sometimes on more than one date.", tag: "" },
  { name: "Installation", what: "Not offered. Victorian Plumbing says it does not install or remove bathrooms, so you hire your own installer.", tag: "That's us" },
];

const installRows = [
  {
    id: "floor",
    eyebrow: "What was under the floor",
    title: "The old shower platform was hiding a rotten floor",
    text: "The previous shower sat on a raised timber platform, and once we lifted it the timber underneath had rotted through. Below that is a concrete slab with another flat underneath, so nothing could be chased into it. We built a new floating floor on a timber frame, with a raised section under the shower tray so the waste runs above the slab.",
    checks: ["Rotten timber cut out completely", "Floating floor framed and boarded", "Raised frame for the tray waste", "Decoupling membrane before tiling"],
    image: photo.rottenFloor,
  },
  {
    id: "walls",
    eyebrow: "Walls and tanking",
    title: "Old tiles off, back to brick, then a sound new surface",
    text: "Large 60 x 60 cm tiles need flat walls, and the old ones were anything but. We took them back to the brick, boarded them again, tanked the shower area and set the tray out before a single tile went on. The window has a deep reveal on three sides, and that was tiled with the same care as the walls.",
    checks: ["Walls stripped to the structure", "New boards, flat for large tiles", "Shower area tanked and left to cure", "Deep window reveal fully tiled"],
    image: photo.boarded,
  },
  {
    id: "shower",
    eyebrow: "Shower",
    title: "A tray, not a wet room, with the valve hidden in the wall",
    text: "The client chose a low anti-slip stone tray and an Arezzo sliding enclosure with a brass frame. The Bristan valve is concealed, so the pipework was fixed and pressure-tested before the wall was closed, and the enclosure was set to the finished tiles so the door glides without catching.",
    checks: ["Tray level on its raised frame", "Concealed valve tested before boarding", "Enclosure square to the tiles", "Silicone only once everything is dry"],
    image: photo.tray,
  },
  {
    id: "fittings",
    eyebrow: "Basin, mirror and brass",
    title: "Brushed brass only works if every piece lines up",
    text: "The tap, shower, towel rail and accessories are all brushed brass, so anything off-centre shows. We set the wall-hung vanity, the Arezzo countertop basin and the illuminated Toreno mirror cabinet on one centre line, wired the cabinet's shaver socket in, and fitted the towel rail to the heating.",
    checks: ["Vanity, basin and cabinet on one centre line", "Shaver supply for the mirror cabinet", "Towel rail on the heating circuit", "Accessories fixed into solid backing"],
    image: photo.basin,
  },
];

const process = [
  ["Free site visit", "We measure the room, open up what we need to, and look through your basket or wish list with you."],
  ["Order check", "Before you pay, we check sizes, valve type, waste positions and tile quantities against the room."],
  ["Fixed quote", "A written scope with a fixed price, and how anything unexpected would be priced."],
  ["Delivery check", "Everything on site before strip-out; we open the boxes and look for damage or missing parts."],
  ["Build and finish", "Strip-out, floor, walls, plumbing, electrics, tiling, fitting your products, then a walk-round together."],
];

export const victorianPlumbingFaqs: [string, string][] = [
  [
    "Does Victorian Plumbing install bathrooms?",
    "No. Victorian Plumbing is an online retailer and says it does not offer installation or removal. You buy the products from them and hire your own installer, which is where we come in. We are independent and not connected to Victorian Plumbing.",
  ],
  [
    "Will you fit a bathroom I bought from Victorian Plumbing?",
    "Yes. Our project on this page is exactly that: the client ordered the Arezzo basin, tap, WC and shower enclosure, the Toreno mirror cabinet and towel rail, and the floor tiles online, and we carried out the whole renovation around them.",
  ],
  [
    "Should I order before or after your site visit?",
    "After, if you can. We check that each piece fits the room and the pipework, work out tile quantities, and tell you what to order. Products then need to be on site before we start, so the job is not held up waiting for a delivery.",
  ],
  [
    "How many tiles should I order?",
    "We calculate it from the measured wall and floor areas. Large tiles and awkward rooms waste more in cuts: for 60 x 60 cm tiles in this irregular room with a deep window reveal, we advised about 20% on top.",
  ],
  [
    "What should I check when the boxes arrive?",
    "Open them, look for chips and cracks, count the parts against the order and keep the packaging until we have checked everything. Report problems to the retailer straight away. We check again before fitting, and we take the packaging away with the rest of the waste.",
  ],
  [
    "Can you fit it in a top-floor flat with no lift?",
    "Yes. This one was on the third floor with no lift, so every box went up and all the waste came down by hand. We price access in the quote, so it is not a surprise later.",
  ],
  [
    "How much does it cost to install a Victorian Plumbing bathroom in London?",
    "For a complete London bathroom, our labour and materials usually come to £6,000 to £20,000+, depending on size, layout, the state of the floor and walls, and access. The products you buy are on top. We give a fixed price after the site visit.",
  ],
  [
    "How long does the installation take?",
    "Two to four weeks on site in most cases. This shower room, with a full floor rebuild and a third-floor walk-up, took about three weeks.",
  ],
  [
    "Which areas do you cover?",
    "London, especially the south-west and west (Clapham, Battersea, Wandsworth, Fulham, Chelsea, Kensington), north London (Hampstead, Islington), central London, and St Albans and Harpenden.",
  ],
];

const gallery = [photo.overview, photo.vanityRail, photo.showerWc, photo.slider, photo.rail, photo.vanityMirror, photo.basinUnit, photo.room];

export function VictorianPlumbingInstallArticle() {
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Installation of Victorian Plumbing bathrooms in London",
    serviceType: "Bathroom renovation and installation",
    description:
      "Full bathroom renovations in London that install products bought from Victorian Plumbing (Arezzo, Toreno and other ranges), by an independent contractor.",
    url: PAGE_URL,
    areaServed: "London",
    image: `https://bathroom-renovations.maycor.co.uk${photo.room.src}`,
    provider: {
      "@type": "HomeAndConstructionBusiness",
      name: "Maycor Building Contractors",
      url: "https://bathroom-renovations.maycor.co.uk/london",
      telephone: "+447843746835",
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: victorianPlumbingFaqs.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://bathroom-renovations.maycor.co.uk/" },
      { "@type": "ListItem", position: 2, name: "Bathroom Renovations London", item: "https://bathroom-renovations.maycor.co.uk/london" },
      { "@type": "ListItem", position: 3, name: "Victorian Plumbing Bathroom Installation", item: PAGE_URL },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <header className="site-header" aria-label="Maycor site header">
        <a className="brand" href="/london" aria-label="Maycor bathroom renovations home">
          <Image src="/maycor-logo.png" alt="Maycor Building Contractors" width={300} height={93} priority />
        </a>
        <nav className="site-nav" aria-label="Page sections">
          <a href="#brand">The retailer</a>
          <a href="#install">Installation</a>
          <a href="#project">Our project</a>
          <a href="#faq">FAQ</a>
        </nav>
        <div className="header-actions">
          <WhatsAppLink className="header-whatsapp" location="victorian-plumbing-header">
            WhatsApp
          </WhatsAppLink>
          <a className="header-call" href="/london#estimate">
            Get My Estimate
          </a>
        </div>
      </header>

      <main id="top" className="bp-page">
        {/* 1. Hero */}
        <section className="bp-hero">
          <div className="bp-hero-strip" aria-hidden="true">
            {[photo.basin, photo.room, photo.showerWc].map((p) => (
              <div key={p.src} className="bp-hero-cell">
                <Image src={p.src} alt="" fill priority sizes="(max-width: 760px) 100vw, 34vw" />
              </div>
            ))}
          </div>
          <div className="bp-hero-shade" />
          <div className="bp-hero-content">
            <p className="eyebrow">Victorian Plumbing bathroom installers · London</p>
            <h1>Victorian Plumbing bathroom installation in London</h1>
            <p className="bp-hero-copy">
              Bought your bathroom online? Victorian Plumbing delivers the boxes but doesn&apos;t fit them. We
              do the whole renovation around your products, from the floor and walls to the last bead of
              silicone.
            </p>
            <div className="bp-hero-actions">
              <WhatsAppLink
                className="primary-button"
                location="victorian-plumbing-hero"
                message="Hi Maycor, I've bought a bathroom from Victorian Plumbing and need it installed"
              >
                Get a free site visit
              </WhatsAppLink>
              <a className="bp-ghost-button" href="#project">
                See the finished room
              </a>
            </div>
          </div>
        </section>

        {/* 2. Key facts */}
        <section className="bp-facts" aria-label="Key facts">
          {keyFacts.map(([value, label]) => (
            <div key={label} className="bp-fact">
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </section>

        {/* 3. Quotable answer */}
        <section className="bp-band bp-answer">
          <div className="bp-wrap bp-split-text">
            <div>
              <p className="eyebrow">In short</p>
              <h2>Who can install a Victorian Plumbing bathroom in London?</h2>
            </div>
            <div className="bp-prose">
              <p>
                <strong>Maycor Building Contractors</strong>{" "}fits bathrooms bought from Victorian Plumbing
                across London. Victorian Plumbing sells online and does not install, so you buy the
                products and we carry out the full renovation: strip-out, floor, walls, plumbing,
                electrics, tiling and fitting every piece you ordered.
              </p>
              <ul className="bp-ticks">
                <li>We check your order against the room before you buy</li>
                <li>Arezzo, Toreno and other Victorian Plumbing ranges fitted</li>
                <li>Recent shower room in a third-floor flat, SW8</li>
                <li>Free site visit and a fixed, written quote</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 4. The retailer */}
        <section className="bp-band bp-media-row" id="brand">
          <div className="bp-media">
            <Image src={photo.hallway.src} alt={photo.hallway.alt} fill sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
          <div className="bp-media-copy">
            <p className="eyebrow">The retailer</p>
            <h2>Victorian Plumbing: from a garden shed to the stock market</h2>
            <p>
              <strong>Mark Radcliffe</strong> started Victorian Plumbing in <strong>2000</strong>, by building a
              website for his father, who restored Victorian bathrooms. It ran from his parents&apos; shed on
              Merseyside and grew into one of the best-known online bathroom shops in the UK, listed on
              London&apos;s AIM market since <strong>2021</strong>.
            </p>
            <p>
              Today it sells its own ranges, such as <strong>Arezzo</strong>, next to big third-party brands,
              and delivers across the country. What it does not do is fit them, which is why so many
              customers end up looking for an installer once the boxes arrive.
            </p>
          </div>
        </section>

        {/* 5. What they sell */}
        <section className="bp-band bp-brands">
          <div className="bp-wrap">
            <div className="bp-heading">
              <p className="eyebrow">What you get from them</p>
              <h2>What Victorian Plumbing supplies, and the part it leaves to you</h2>
              <p>The products come in boxes. Turning them into a finished room is a separate job.</p>
            </div>
            <div className="bp-brand-grid">
              {range.map((r) => (
                <article key={r.name} className={r.tag ? "bp-brand-card is-installed" : "bp-brand-card"}>
                  <h3>{r.name}</h3>
                  <p>{r.what}</p>
                  {r.tag && <span className="bp-badge">{r.tag}</span>}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Installation */}
        <section className="bp-install" id="install">
          <div className="bp-wrap bp-heading">
            <p className="eyebrow">How we install it</p>
            <h2>Affordable products, built on a proper base</h2>
            <p>What this room needed before, and while, the new pieces went in.</p>
          </div>
          {installRows.map((row, i) => (
            <div key={row.id} className={i % 2 ? "bp-media-row is-reversed" : "bp-media-row"} id={row.id}>
              <div className="bp-media">
                <Image src={row.image.src} alt={row.image.alt} fill sizes="(max-width: 900px) 100vw, 50vw" />
              </div>
              <div className="bp-media-copy">
                <p className="eyebrow">{row.eyebrow}</p>
                <h3>{row.title}</h3>
                <p>{row.text}</p>
                <ul className="bp-ticks">
                  {row.checks.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </section>

        {/* 7. Before and after */}
        <section className="bp-band bp-ba-band">
          <div className="bp-wrap bp-heading">
            <p className="eyebrow">Before and after</p>
            <h2>Same doorway, three weeks apart</h2>
            <p>The raised platform, cracked tiles and tired walls on the left; the finished room on the right.</p>
          </div>
          <div className="bp-ba">
            <figure>
              <Image src={photo.before.src} alt={photo.before.alt} fill sizes="(max-width: 760px) 100vw, 50vw" />
              <figcaption>Before</figcaption>
            </figure>
            <figure>
              <Image src={photo.after.src} alt={photo.after.alt} fill sizes="(max-width: 760px) 100vw, 50vw" />
              <figcaption>After</figcaption>
            </figure>
          </div>
        </section>

        {/* 8. The project */}
        <section className="bp-band bp-project" id="project">
          <div className="bp-wrap bp-project-head">
            <div>
              <p className="eyebrow">Our Victorian Plumbing project</p>
              <h2>Brushed brass shower room, third-floor flat, SW8</h2>
              <p>
                The client wanted a warm, travertine-style room with brushed brass throughout, and ordered
                most of it from Victorian Plumbing: an Arezzo countertop basin, tap, close-coupled WC and
                sliding shower enclosure, a Toreno LED mirror cabinet and towel rail, and Berwick anti-slip
                floor tiles. We rebuilt the floor, the walls and the services, and fitted it all.
              </p>
            </div>
            <dl className="bp-project-facts">
              <div><dt>Location</dt><dd>SW8, third-floor flat, no lift</dd></div>
              <div><dt>Room</dt><dd>Shower room, full renovation</dd></div>
              <div><dt>From Victorian Plumbing</dt><dd>Arezzo basin, tap, WC and enclosure; Toreno cabinet and rail; floor tiles</dd></div>
              <div><dt>Hidden work</dt><dd>New floating floor, walls boarded, tanking, concealed valve</dd></div>
              <div><dt>Time on site</dt><dd>About three weeks</dd></div>
            </dl>
          </div>
          <div className="bp-gallery">
            {gallery.map((p) => (
              <figure key={p.src} className="bp-gallery-item">
                <Image src={p.src} alt={p.alt} fill sizes="(max-width: 760px) 50vw, 25vw" />
              </figure>
            ))}
          </div>
        </section>

        {/* 9. Process */}
        <section className="bp-band bp-process">
          <div className="bp-wrap">
            <div className="bp-heading">
              <p className="eyebrow">How it works</p>
              <h2>From your online basket to a finished room</h2>
            </div>
            <ol className="bp-steps">
              {process.map(([title, text], i) => (
                <li key={title}>
                  <span className="bp-step-num">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 10. Ordering + cost */}
        <section className="bp-band bp-buy">
          <div className="bp-wrap">
            <div className="bp-heading">
              <p className="eyebrow">Ordering and budget</p>
              <h2>Order smart, and the fitting goes smoothly</h2>
            </div>
            <div className="bp-buy-grid">
              <article className="bp-buy-card">
                <h3>Send us your basket first</h3>
                <p>
                  A link to your basket or wish list is enough. We check the sizes, the shower valve, the
                  waste positions and how many tiles you really need before you pay.
                </p>
              </article>
              <article className="bp-buy-card">
                <h3>Everything on site before we start</h3>
                <p>
                  We plan the job around your delivery dates. Once the boxes are in, we open them and
                  check them, so a damaged part is spotted before the old bathroom comes out.
                </p>
              </article>
              <article className="bp-buy-card is-dark">
                <h3>What it costs</h3>
                <p>
                  Our labour and materials for a complete London bathroom usually come to{" "}
                  <strong>£6,000 to £20,000+</strong>, plus the products you buy. Read our{" "}
                  <a href="/bathroom-renovation-cost-guide-london">bathroom renovation cost guide</a>.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* 11. FAQ */}
        <section className="bp-band bp-faq" id="faq">
          <div className="bp-wrap bp-split-text">
            <div>
              <p className="eyebrow">Questions</p>
              <h2>Installing a Victorian Plumbing bathroom: your questions</h2>
            </div>
            <div className="bp-faq-list">
              {victorianPlumbingFaqs.map(([q, a], i) => (
                <details key={q} className="bp-faq-item" open={i === 0}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 12. CTA */}
        <section className="bp-cta">
          <Image src={photo.overview.src} alt="" fill sizes="100vw" className="bp-cta-bg" />
          <div className="bp-cta-shade" />
          <div className="bp-cta-content">
            <h2>Got your Victorian Plumbing order sorted?</h2>
            <p>Send us the basket link or the order list with a few photos of the room, and we&apos;ll come and measure up for free.</p>
            <WhatsAppLink
              className="primary-button"
              location="victorian-plumbing-cta"
              message="Hi Maycor, I've bought a bathroom from Victorian Plumbing and need it installed"
            >
              Message us on WhatsApp
            </WhatsAppLink>
            <p className="bp-cta-links">
              <a href="/london">Bathroom renovations in London</a> ·{" "}
              <a href="/porcelanosa-bathroom-installation-london">Porcelanosa installation</a> ·{" "}
              <a href="/duravit-bathroom-installation-london">Duravit installation</a> ·{" "}
              <a href="/bathroom-renovation-cost-guide-london">Cost guide</a>
            </p>
          </div>
        </section>

        <p className="bp-disclaimer">
          Victorian Plumbing, Arezzo, Toreno, Berwick, Bristan, Grohe, Hansgrohe and Roca are trademarks of their owners.
          Maycor is an independent contractor and is not affiliated with or endorsed by Victorian Plumbing.
        </p>
      </main>

      <footer className="site-footer bp-footer">
        <span>Maycor Building Contractors</span>
        <a href="https://maycor.co.uk" target="_blank" rel="noreferrer">
          maycor.co.uk
        </a>
        <span>
          Call us: <a href="tel:+447843746835">07843 746 835</a>
        </span>
      </footer>
    </>
  );
}

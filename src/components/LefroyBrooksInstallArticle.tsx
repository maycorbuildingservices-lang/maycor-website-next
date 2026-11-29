import Image from "next/image";
import { WhatsAppLink } from "./WhatsAppLink";

/*
 * Lefroy Brooks brand page (2026-11-29), on the full-width brand-page template (bp-*).
 * Copy written fresh; do not paste paragraphs from the other brand pages.
 *
 * Proof job: the sage herringbone bathroom, listed on maycor.co.uk as "Elegant herringbone tile
 * bathroom", Fulham SW6 (projects.ts slug herringbone-tile-bathroom-fulham). The client is never
 * named. Victor confirmed 2026-11-29: Maycor renovated the whole room; it used to be a dressing
 * room, so every supply, waste and the WC soil pipe were run from scratch, the soil pipe under the
 * back bedroom floor to the external stack. Victor: the basin taps, bath shower mixer, ceiling
 * shower and towel rails are Lefroy Brooks (he also said the wall lights; they are left unbranded
 * on the page because it is not confirmed that Lefroy Brooks makes lighting). Vanity, basins, WC,
 * bath and tiles are not credited to a brand.
 *
 * Images: 16 enhanced photos + 3 close-ups cropped from the 50 MP originals (same photos as the
 * maycor.co.uk project, re-processed and re-cropped). 161057757 left out (tape measure in shot).
 * Brand facts checked 2026-11-29: British brand started in the 1980s by Christo Lefroy Brooks
 * (Companies House: Lefroy Brooks Diffusion Ltd, 1982; brand usually dated 1985); collections
 * named after the period they draw on, e.g. 1900 Classic, 1910 La Chapelle, 1930 Mackintosh;
 * taps, showers, accessories and chinaware. No founding year is printed, only "the 1980s".
 */

const PAGE_URL = "https://bathroom-renovations.maycor.co.uk/lefroy-brooks-bathroom-installation-london";
const IMG = "/images/lefroy-brooks";

const photo = {
  alcove: { src: `${IMG}/lefroy-brooks-bath-shower-mixer-herringbone-alcove.jpg`, alt: "Lefroy Brooks bath shower mixer with handset in a sage herringbone tiled alcove above a marble-topped panelled bath" },
  vanity: { src: `${IMG}/lefroy-brooks-cross-head-taps-double-vanity.jpg`, alt: "Lefroy Brooks nickel cross-head basin taps on a double vanity with a marble-effect splashback" },
  ceiling: { src: `${IMG}/lefroy-brooks-ceiling-shower-panelled-bath.jpg`, alt: "Lefroy Brooks ceiling shower rose over a panelled bath, sage herringbone tiles and nickel towel rail" },
  rail: { src: `${IMG}/herringbone-bath-alcove-shower-rail.jpg`, alt: "Bath alcove with shower rail, ceiling shower, recessed niche and sage herringbone tiling" },
  niche: { src: `${IMG}/sage-herringbone-tiles-recessed-niche.jpg`, alt: "Sage-green herringbone tiles set out around a long recessed niche above the bath" },
  bathDeck: { src: `${IMG}/marble-topped-panelled-bath.jpg`, alt: "Panelled bath with a marble-effect deck and the Lefroy Brooks mixer, vanity in the foreground" },
  doorway: { src: `${IMG}/double-vanity-from-the-doorway.jpg`, alt: "Double vanity with reeded doors and nickel taps seen from the doorway, wood floor" },
  full: { src: `${IMG}/lefroy-brooks-bathroom-fulham-full-view.jpg`, alt: "Full view of the Fulham bathroom: double vanity under a wide mirror, bath alcove and WC" },
  vanityBath: { src: `${IMG}/vanity-bath-and-wc-oak-floor.jpg`, alt: "Double vanity, bath and WC along one wall of the bathroom" },
  mirrorDoor: { src: `${IMG}/double-vanity-mirror-and-door.jpg`, alt: "Double vanity and mirror wall with the panelled door to the landing" },
  fromDoor: { src: `${IMG}/bathroom-from-the-door-vanity-bath-wc.jpg`, alt: "The bathroom from the door: vanity, bath alcove and WC in one view" },
  mirror: { src: `${IMG}/mirror-reflecting-herringbone-tiles.jpg`, alt: "The vanity mirror reflecting the sage herringbone tiling and the bath alcove" },
  lights: { src: `${IMG}/glass-wall-lights-either-side-of-mirror.jpg`, alt: "Glass wall lights either side of the mirror above the double vanity" },
  framed: { src: `${IMG}/vanity-bath-framed-by-panelled-door.jpg`, alt: "Vanity, bath and WC framed by the open panelled door" },
  reflection: { src: `${IMG}/bath-and-niche-in-the-vanity-mirror.jpg`, alt: "The bath and recessed niche reflected in the full-width vanity mirror" },
  corner: { src: `${IMG}/vanity-corner-towel-rail-and-bath.jpg`, alt: "Corner of the vanity looking through to the bath and the nickel towel rail" },
  tapsClose: { src: `${IMG}/lefroy-brooks-basin-taps-close-up.jpg`, alt: "Close-up of Lefroy Brooks nickel cross-head basin taps on a twin-basin vanity" },
  mixerClose: { src: `${IMG}/lefroy-brooks-bath-mixer-close-up.jpg`, alt: "Close-up of the Lefroy Brooks bath shower mixer with white ceramic handset below the tiled niche" },
  rose: { src: `${IMG}/lefroy-brooks-ceiling-shower-rose.jpg`, alt: "Lefroy Brooks square ceiling shower rose set into the ceiling above the herringbone tiles" },
};

const keyFacts = [
  ["1980s", "British brand, started by Christo Lefroy Brooks"],
  ["1900–1930", "The eras its collections are drawn from"],
  ["4 kinds", "Of Lefroy Brooks fittings in our project"],
  ["From scratch", "Every pipe, including the WC soil run"],
  ["Free", "Site visit and fixed quote"],
];

const range = [
  { name: "Basin taps", what: "Pillar taps and three-hole mixers with cross-head or lever handles, in finishes beyond plain chrome.", ours: true },
  { name: "Bath mixers", what: "Deck and wall-mounted bath shower mixers with a hand shower, many in a classic telephone style.", ours: true },
  { name: "Showers", what: "Thermostatic valves, exposed and concealed, with roses for the wall or the ceiling.", ours: true },
  { name: "Towel rails and accessories", what: "Towel rails, rings, holders and shelves designed to match the brassware.", ours: true },
  { name: "Chinaware", what: "Basins and WCs in period styles, to pair with the taps.", ours: false },
  { name: "Kitchen taps", what: "Mixers and taps for the kitchen, in the same styles and finishes.", ours: false },
];

const installRows = [
  {
    id: "pipework",
    eyebrow: "A new bathroom in an old house",
    title: "This room was a dressing room, so every pipe is new",
    text: "There was no water, no waste and no soil pipe here to start with. We ran new hot and cold supplies and wastes to every fitting. The hardest part was a new soil pipe for the WC: it went under the floor of the back bedroom and out to the external stack, keeping a steady fall all the way. The bedroom floor was then put back as we found it.",
    checks: ["Soil route planned before any floor came up", "Steady fall to the external stack", "Supplies and wastes run to every fitting", "Everything tested before the floors closed"],
    image: photo.full,
  },
  {
    id: "brassware",
    eyebrow: "Lefroy Brooks brassware",
    title: "Period taps on modern plumbing behind the wall",
    text: "Lefroy Brooks pieces look a century old, but they are fitted to today's standards. The cross-head basin taps sit on a twin-basin vanity and the bath shower mixer stands on the bath deck. A concealed thermostatic valve on the alcove wall runs the ceiling shower. Each one was set from the product drawings, so the handles line up and nothing is off-centre.",
    checks: ["Tap holes set from the drawings", "Concealed valve tested before tiling", "Bath mixer square to the niche above", "Nickel finish protected until handover"],
    image: photo.tapsClose,
  },
  {
    id: "shower",
    eyebrow: "Ceiling shower over the bath",
    title: "A rain shower in the ceiling needs a plan above it",
    text: "The square Lefroy Brooks rose sits flush in the ceiling over the bath. Its supply runs above the ceiling to the thermostatic valve, so it was fixed and pressure-tested before the ceiling was boarded. The rose was centred on the bath, not just on the ceiling.",
    checks: ["Supply fixed and tested above the ceiling", "Rose centred over the bath", "Alcove tanked before tiling", "Shower rail set to the bath edge"],
    image: photo.rose,
  },
  {
    id: "tiles",
    eyebrow: "Herringbone tiling",
    title: "We plan herringbone from the middle of the wall outwards",
    text: "The sage-green herringbone wraps the bath alcove, with a long recessed niche built into the pattern. A pattern this busy shows the smallest slip. So we marked the middle of the back wall first and worked the niche and both edges out from that point. Then we finished the bath with a marble-effect deck and a painted panelled front.",
    checks: ["Pattern started from the middle of the wall", "Niche sized to whole tiles", "Clean mitres at every corner", "Panelled bath front painted to match the joinery"],
    image: photo.niche,
  },
];

const process = [
  ["Free site visit", "We look at the room, trace where water, waste and soil can run, and go through the Lefroy Brooks pieces you like."],
  ["Routes and drawings", "We check each product drawing against the walls, the ceiling and the floor void before anything is ordered."],
  ["Fixed quote", "A written scope and price, including the pipe runs through the rest of the house."],
  ["First fix", "Strip-out, new pipework and the soil run, valves, backing and tanking, pressure-tested while the walls are still open."],
  ["Finish", "Tiling, fitting the brassware, making good in the rooms we passed through, and a final check of every tap and valve together."],
];

export const lefroyBrooksFaqs: [string, string][] = [
  [
    "Are you an official Lefroy Brooks installer?",
    "No. We are an independent London contractor, not appointed by Lefroy Brooks. We install Lefroy Brooks taps, bath mixers, showers and towel rails as part of complete bathroom renovations.",
  ],
  [
    "Can you turn a dressing room or bedroom into a bathroom?",
    "Yes, and our Lefroy Brooks project was exactly that. The key question is where the WC soil pipe can go. We find a route to the stack with a proper fall, then run new supplies and wastes to every fitting.",
  ],
  [
    "Do I need good water pressure for a Lefroy Brooks ceiling shower?",
    "A ceiling rose works best with decent pressure and flow, so we test both at the site visit. If they are low, we tell you before you order, and the answer may be a pump or a different hot water system.",
  ],
  [
    "Can I buy the Lefroy Brooks products myself?",
    "Yes. Order from a Lefroy Brooks stockist and send us the product codes early, because the valve depths and tap hole positions decide how we build the walls and the deck.",
  ],
  [
    "Can you supply the Lefroy Brooks fittings for me?",
    "Yes. We place the order with our suppliers and schedule the delivery, so the brassware arrives when the walls are ready for it.",
  ],
  [
    "Does herringbone tiling cost more?",
    "Yes. It takes longer to set out and needs more cuts than a straight layout, so allow more time and some extra tiles. Our cost guide explains how tiling choices affect the price.",
  ],
  [
    "How much does a Lefroy Brooks bathroom cost to install in London?",
    "For a complete London bathroom, labour and materials usually come to £6,000 to £20,000+, with the Lefroy Brooks pieces on top. Building a bathroom in a room that never had one, with new soil and supply runs, puts a job towards the higher end.",
  ],
  [
    "How long does it take?",
    "Usually two to four weeks on site once the products are in. New pipe runs through other rooms, as in our project, push it towards four.",
  ],
  [
    "Do you work in Fulham and the rest of London?",
    "Yes. Fulham, Chelsea, Kensington, Hammersmith, Putney, Clapham and the rest of west and south-west London, north London, the centre, and St Albans and Harpenden.",
  ],
];

const gallery = [photo.rail, photo.framed, photo.mirror, photo.lights, photo.bathDeck, photo.doorway, photo.reflection, photo.corner];

export function LefroyBrooksInstallArticle() {
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Lefroy Brooks bathroom installation in London",
    serviceType: "Bathroom renovation and installation",
    description:
      "Installation of Lefroy Brooks basin taps, bath shower mixers, ceiling showers and towel rails as part of a full bathroom renovation in London, by an independent contractor.",
    url: PAGE_URL,
    areaServed: "London",
    image: `https://bathroom-renovations.maycor.co.uk${photo.alcove.src}`,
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
    mainEntity: lefroyBrooksFaqs.map(([question, answer]) => ({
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
      { "@type": "ListItem", position: 3, name: "Lefroy Brooks Bathroom Installation", item: PAGE_URL },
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
          <a href="#brand">The brand</a>
          <a href="#install">Installation</a>
          <a href="#project">Our project</a>
          <a href="#faq">FAQ</a>
        </nav>
        <div className="header-actions">
          <WhatsAppLink className="header-whatsapp" location="lefroy-brooks-header">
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
            {[photo.vanity, photo.alcove, photo.ceiling].map((p) => (
              <div key={p.src} className="bp-hero-cell">
                <Image src={p.src} alt="" fill priority sizes="(max-width: 760px) 100vw, 34vw" />
              </div>
            ))}
          </div>
          <div className="bp-hero-shade" />
          <div className="bp-hero-content">
            <p className="eyebrow">Lefroy Brooks bathroom installers · London</p>
            <h1>Lefroy Brooks bathroom installation in London</h1>
            <p className="bp-hero-copy">
              Period-style Lefroy Brooks taps, bath mixers, ceiling showers and towel rails, fitted in a
              complete renovation with the pipework, tiling and joinery they deserve.
            </p>
            <div className="bp-hero-actions">
              <WhatsAppLink
                className="primary-button"
                location="lefroy-brooks-hero"
                message="Hi Maycor, I'd like a quote for a bathroom with Lefroy Brooks fittings"
              >
                Get a free site visit
              </WhatsAppLink>
              <a className="bp-ghost-button" href="#project">
                See our Lefroy Brooks bathroom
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
              <h2>Who installs Lefroy Brooks bathrooms in London?</h2>
            </div>
            <div className="bp-prose">
              <p>
                <strong>Maycor Building Contractors</strong>{" "}is a London renovation firm, independent of the brand,
                that fits Lefroy Brooks brassware: basin taps, bath shower mixers, thermostatic showers and
                towel rails. We build the whole room around them, including new pipework where a bathroom
                never existed, tanking, tiling and joinery.
              </p>
              <ul className="bp-ticks">
                <li>Complete bathrooms, not just swapping the taps</li>
                <li>New water, waste and soil runs through period houses</li>
                <li>Recent herringbone bathroom with Lefroy Brooks fittings, Fulham SW6</li>
                <li>Free site visit and a fixed, written quote</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 4. The brand */}
        <section className="bp-band bp-media-row" id="brand">
          <div className="bp-media">
            <Image src={photo.mixerClose.src} alt={photo.mixerClose.alt} fill sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
          <div className="bp-media-copy">
            <p className="eyebrow">The brand</p>
            <h2>Lefroy Brooks: British brassware with a sense of history</h2>
            <p>
              Lefroy Brooks was started in England in the <strong>1980s</strong> by{" "}
              <strong>Christo Lefroy Brooks</strong>. The idea behind it is well-made brassware that looks as if it has
              always belonged in a period house.
            </p>
            <p>
              Its collections are named after the decade they draw on, such as{" "}
              <strong>1900 Classic</strong>, the French-inspired <strong>1910 La Chapelle</strong> and the
              Art Deco <strong>1930 Mackintosh</strong>. That makes it a natural choice for Victorian,
              Edwardian and Georgian homes, and for anyone who wants a bathroom that won&apos;t date.
            </p>
          </div>
        </section>

        {/* 5. What Lefroy Brooks makes */}
        <section className="bp-band bp-brands">
          <div className="bp-wrap">
            <div className="bp-heading">
              <p className="eyebrow">The Lefroy Brooks range</p>
              <h2>What Lefroy Brooks makes</h2>
              <p>Brassware first, with matching accessories and chinaware. The cards marked below are in our project.</p>
            </div>
            <div className="bp-brand-grid">
              {range.map((r) => (
                <article key={r.name} className={r.ours ? "bp-brand-card is-installed" : "bp-brand-card"}>
                  <h3>{r.name}</h3>
                  <p>{r.what}</p>
                  {r.ours && <span className="bp-badge">In our project</span>}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Installation */}
        <section className="bp-install" id="install">
          <div className="bp-wrap bp-heading">
            <p className="eyebrow">How we install it</p>
            <h2>Beautiful brassware, sound plumbing</h2>
            <p>What it took to put a Lefroy Brooks bathroom into a room that was never a bathroom.</p>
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

        {/* 7. The project */}
        <section className="bp-band bp-project" id="project">
          <div className="bp-wrap bp-project-head">
            <div>
              <p className="eyebrow">Our Lefroy Brooks project</p>
              <h2>Sage herringbone bathroom, Fulham SW6</h2>
              <p>
                A former dressing room in a period house, turned into a bathroom from scratch. It has Lefroy Brooks nickel cross-head taps on a twin-basin vanity with reeded doors, a Lefroy Brooks bath
                shower mixer and ceiling shower over a marble-topped panelled bath, plus matching towel rails. Around them are sage-green herringbone tiles, glass wall lights and a wide mirror.
              </p>
            </div>
            <dl className="bp-project-facts">
              <div><dt>Location</dt><dd>Fulham SW6, period house</dd></div>
              <div><dt>Room</dt><dd>Former dressing room, now a bathroom</dd></div>
              <div><dt>Lefroy Brooks</dt><dd>Basin taps, bath shower mixer, ceiling shower, towel rails</dd></div>
              <div><dt>Hidden work</dt><dd>All new supplies and wastes, soil pipe to the external stack</dd></div>
              <div><dt>Details</dt><dd>Herringbone alcove, recessed niche, panelled bath, twin basins</dd></div>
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

        {/* 8. Process */}
        <section className="bp-band bp-process">
          <div className="bp-wrap">
            <div className="bp-heading">
              <p className="eyebrow">How it works</p>
              <h2>From a wish list of fittings to a finished room</h2>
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

        {/* 9. Buying + cost */}
        <section className="bp-band bp-buy">
          <div className="bp-wrap">
            <div className="bp-heading">
              <p className="eyebrow">Buying and budget</p>
              <h2>Choosing and ordering your Lefroy Brooks pieces</h2>
            </div>
            <div className="bp-buy-grid">
              <article className="bp-buy-card">
                <h3>Pick the look first</h3>
                <p>
                  Decide on the period style and the finish early, and keep every piece in the same family,
                  so taps, shower and towel rails match.
                </p>
              </article>
              <article className="bp-buy-card">
                <h3>Then share the codes</h3>
                <p>
                  Whether you buy from a stockist or we order for you, we need the product codes before
                  first fix, because valves and pipe positions are built into the walls.
                </p>
              </article>
              <article className="bp-buy-card is-dark">
                <h3>What it costs</h3>
                <p>
                  Most complete London bathrooms we build land between{" "}
                  <strong>£6,000 and £20,000+</strong> for our work and materials, with the Lefroy Brooks fittings on top. Read our{" "}
                  <a href="/bathroom-renovation-cost-guide-london">bathroom renovation cost guide</a>.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* 10. FAQ */}
        <section className="bp-band bp-faq" id="faq">
          <div className="bp-wrap bp-split-text">
            <div>
              <p className="eyebrow">Questions</p>
              <h2>Lefroy Brooks installation: what people ask us</h2>
            </div>
            <div className="bp-faq-list">
              {lefroyBrooksFaqs.map(([q, a], i) => (
                <details key={q} className="bp-faq-item" open={i === 0}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 11. CTA */}
        <section className="bp-cta">
          <Image src={photo.fromDoor.src} alt="" fill sizes="100vw" className="bp-cta-bg" />
          <div className="bp-cta-shade" />
          <div className="bp-cta-content">
            <h2>Planning a Lefroy Brooks bathroom?</h2>
            <p>Send us the pieces you have in mind and a few photos of the room, and we&apos;ll come and measure up for free.</p>
            <WhatsAppLink
              className="primary-button"
              location="lefroy-brooks-cta"
              message="Hi Maycor, I'd like a quote for a bathroom with Lefroy Brooks fittings"
            >
              Message us on WhatsApp
            </WhatsAppLink>
            <p className="bp-cta-links">
              <a href="/london">Bathroom renovations in London</a> ·{" "}
              <a href="/porcelanosa-bathroom-installation-london">Porcelanosa installation</a> ·{" "}
              <a href="/villeroy-boch-bathroom-installation-london">Villeroy &amp; Boch installation</a> ·{" "}
              <a href="/duravit-bathroom-installation-london">Duravit installation</a> ·{" "}
              <a href="/grohe-bathroom-installation-london">Grohe installation</a>
            </p>
          </div>
        </section>

        <p className="bp-disclaimer">
          Lefroy Brooks, 1900 Classic, La Chapelle and Mackintosh are trademarks of their owners. Maycor is an
          independent contractor and is not affiliated with or endorsed by Lefroy Brooks.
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

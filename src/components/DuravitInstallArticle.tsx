import Image from "next/image";
import { WhatsAppLink } from "./WhatsAppLink";

/*
 * Duravit brand page (2026-11-28), on the full-width brand-page template (bp-*).
 * Copy written fresh for this brand; do not paste paragraphs from the other brand pages.
 *
 * Proof job: the bathroom with the bath on a tiled step, one of four bathrooms Maycor renovated
 * in the same London house (photos and video 2026-07-26). Victor confirmed 2026-11-28: the double
 * washbasin, the vanity unit, the wall-hung WC and the bath are Duravit; the wall and floor tiles
 * are Porcelanosa. Victor said only the WC seat was Grohe; at his request the GROHE mark on the
 * seat was removed from one photo (093625723). The flush plate, shower system, bath taps, mirror
 * and towel rail are not named. The area of the house is not recorded, so the page says "London".
 *
 * Images: 13 enhanced photos + 4 gently graded frames from the walkthrough video (frames showing the 3D Porcelanosa tile were dropped: the phone video smears its relief) (new images, not used on any
 * other page). Enhancement = light white balance, local contrast, gentle sharpening.
 *
 * Brand facts checked 2026-11-28 (Wikipedia, duravit.com history/brand pages): origins 1817,
 * when Georg Friedrich Horn set up an earthenware factory in Hornberg in the Black Forest;
 * crockery first, sanitaryware later (sources disagree on the year, so no year is given);
 * Philippe Starck collaboration from 1994 (Starck 1). Product categories from duravit.com.
 */

const PAGE_URL = "https://bathroom-renovations.maycor.co.uk/duravit-bathroom-installation-london";
const IMG = "/images/duravit";

const photo = {
  room: { src: `${IMG}/duravit-bath-walk-in-shower-london.jpg`, alt: "Duravit built-in bath on a tiled step beside a glass walk-in shower, Porcelanosa linear stone-effect tiles on the walls" },
  vanity: { src: `${IMG}/duravit-double-basin-vanity-unit.jpg`, alt: "Duravit double washbasin on a white gloss wall-hung vanity unit with four drawers, large mirror above" },
  bathStep: { src: `${IMG}/duravit-bath-on-tiled-step.jpg`, alt: "Duravit bath set into a tiled platform with a step, glass shower screen and window alongside" },
  wcVanity: { src: `${IMG}/duravit-wall-hung-wc-and-vanity.jpg`, alt: "Duravit wall-hung WC next to the Duravit double vanity unit, chrome flush plate in the tiled wall" },
  wcRail: { src: `${IMG}/duravit-vanity-wc-heated-towel-rail.jpg`, alt: "Duravit vanity unit and wall-hung WC with a tall chrome heated towel rail by the door" },
  bathShower: { src: `${IMG}/duravit-built-in-bath-glass-shower.jpg`, alt: "Built-in Duravit bath with deck-mounted taps, walk-in shower with rainfall head and black recessed niche behind" },
  overview: { src: `${IMG}/duravit-bathroom-overview.jpg`, alt: "Overview of the bathroom: Duravit bath on its step, walk-in shower, WC and vanity, staircase through the door" },
  landing: { src: `${IMG}/duravit-bathroom-from-landing.jpg`, alt: "The bathroom seen from the landing, Duravit vanity and bath at the far end" },
  fromDoor: { src: `${IMG}/duravit-vanity-and-bath-from-door.jpg`, alt: "From the door: the Duravit double vanity in front, the bath on its tiled step behind" },
  mirror: { src: `${IMG}/duravit-double-vanity-mirror.jpg`, alt: "Duravit double basin with two chrome mixer taps under a wide mirror reflecting the towel rail" },
  vanityStep: { src: `${IMG}/duravit-vanity-step-up-bath.jpg`, alt: "Duravit vanity unit with the tiled steps up to the bath alongside" },
  bathAbove: { src: `${IMG}/duravit-bath-and-walk-in-shower-from-above.jpg`, alt: "The Duravit bath from above on its tiled platform, with the walk-in shower and heated towel rail beyond" },
  fromStep: { src: `${IMG}/duravit-wc-and-towel-rail-from-bath-step.jpg`, alt: "Looking back from the bath step to the Duravit wall-hung WC, vanity and the door to the landing" },
  wcAbove: { src: `${IMG}/duravit-wall-hung-wc-from-above.jpg`, alt: "Duravit wall-hung WC and vanity seen from above, with the chrome towel rail by the door" },
  basinWindow: { src: `${IMG}/duravit-double-basin-mirror-window.jpg`, alt: "Duravit double basin and wall-hung vanity under a wide mirror, Porcelanosa wall tiles" },
  shower: { src: `${IMG}/walk-in-shower-black-niche.jpg`, alt: "Walk-in shower with a thermostatic rainfall system and a black recessed niche, Porcelanosa tiles" },
  doorway: { src: `${IMG}/duravit-bathroom-through-doorway.jpg`, alt: "The bathroom through the open door: Duravit vanity on the right, bath step at the far wall" },
};

const keyFacts = [
  ["1817", "Founded in Hornberg, Black Forest"],
  ["1994", "First Philippe Starck collection"],
  ["4 pieces", "Basin, vanity, WC and bath in our project"],
  ["No tiles", "Duravit makes none; ours are Porcelanosa"],
  ["Free", "Site visit and fixed quote"],
];

const range = [
  { name: "Washbasins", what: "Furniture, countertop, wall-hung and pedestal basins, including compact sizes for cloakrooms.", ours: true },
  { name: "Vanity units", what: "Wall-hung and floor-standing furniture, tall cabinets and mirror cabinets, in ranges such as L-Cube and Ketho.2.", ours: true },
  { name: "WCs", what: "Wall-hung and floor-standing WCs, rimless versions, and SensoWash shower-toilets.", ours: true },
  { name: "Baths", what: "Built-in, back-to-wall, corner and freestanding baths, some with whirlpool systems.", ours: true },
  { name: "Shower trays", what: "Low trays such as Tempano and Sustano, for walk-in and enclosed showers.", ours: false },
  { name: "Taps and mirrors", what: "Basin, bath and shower taps, and lit mirrors with sensor switches and demisting.", ours: false },
];

const installRows = [
  {
    id: "vanity",
    eyebrow: "Basins and vanity units",
    title: "A double vanity has to hang dead level",
    text: "A long wall-hung unit with a one-piece ceramic top shows the smallest tilt, and it carries a lot of weight once the drawers are full. We fix solid backing into the wall at first fix, bring two wastes and four supplies out exactly where the unit needs them, then hang it level with the tile lines.",
    checks: ["Backing fixed before the wall is boarded", "Wastes and supplies set from the drawing", "Unit level along its full length", "Drawers adjusted so the gaps run true"],
    image: photo.vanity,
  },
  {
    id: "wc",
    eyebrow: "Wall-hung WCs",
    title: "The WC is only as solid as the frame behind it",
    text: "Behind a wall-hung WC there is a concealed cistern and carrier, and it takes the full load of anyone sitting on the pan. We bolt it down and back to the structure, agree the seat height with you, and line the push plate up with the tile grid before boarding.",
    checks: ["Carrier bolted down and back", "Seat height set to suit you", "Push plate lined up with the tile grid", "Cistern reachable for servicing"],
    image: photo.wcVanity,
  },
  {
    id: "bath",
    eyebrow: "Built-in baths",
    title: "A bath set into a tiled step is built like a small room",
    text: "Here the bath sits inside a platform with a step up from the floor. We framed the platform, supported the bath on its feet and a solid bed, tanked the surround and the step, and tiled the whole thing in the same Porcelanosa tile as the floor, so it reads as one piece.",
    checks: ["Bath fully supported, not hanging on the rim", "Platform and step tanked before tiling", "Waste tested before the platform is closed", "Deck taps set before the tiles go on"],
    image: photo.bathStep,
  },
  {
    id: "tiles",
    eyebrow: "Porcelanosa tiles",
    title: "Duravit makes no tiles, so we pair it with Porcelanosa",
    text: "Duravit covers the sanitaryware and furniture; the walls and floor need a tile maker. In this room large-format Porcelanosa tiles with a linear stone grain run around the walls, with a textured tile on the window wall and a matching tile on the floor and the bath platform.",
    checks: ["Walls flattened for large formats", "Grain running the same way on every wall", "Platform edges finished without bulky trims", "Floor tile carried up the step"],
    image: photo.bathShower,
  },
];

const process = [
  ["Free site visit", "We measure the room, check the floor, walls and pipework, and look at the Duravit pieces you have in mind."],
  ["Product check", "We go through the drawings for each piece: pipe positions, frame heights, the bath size and the access."],
  ["Fixed quote", "A written scope of works, with what is included and what could change the price."],
  ["First fix", "Strip-out, frames, backing, pipework, electrics and tanking, all tested before boarding."],
  ["Finish", "Tiling, fitting the Duravit pieces, sealing and decorating, then a walk-round with you."],
];

export const duravitFaqs: [string, string][] = [
  [
    "Are you an official Duravit installer?",
    "No. We are an independent firm and Duravit has not appointed or approved us. We install Duravit washbasins, vanity units, wall-hung WCs and baths as part of complete bathroom renovations.",
  ],
  [
    "Does Duravit make tiles?",
    "No. Duravit makes sanitaryware, bathroom furniture, baths, shower trays, taps and mirrors, but not tiles. In our Duravit project we used Porcelanosa tiles for the walls and floor.",
  ],
  [
    "Can I buy the Duravit products myself?",
    "Yes. Order from any Duravit stockist and we fit what arrives. Share the product codes early so we can set the pipework, frames and backing to suit each piece.",
  ],
  [
    "Can you supply the Duravit products for me?",
    "Yes. We order Duravit through our suppliers and time the delivery to the programme, so you have one point of contact for products and fitting.",
  ],
  [
    "Can you fit a Duravit double vanity unit?",
    "Yes. We add solid backing in the wall, bring the two wastes and the supplies out where the unit needs them, and hang it level along its full length.",
  ],
  [
    "Can you build a bath into a tiled platform or step?",
    "Yes. We frame the platform, support the bath on a solid base, tank the surround and tile it to match the floor, keeping access to the waste.",
  ],
  [
    "How much does a Duravit bathroom cost to install in London?",
    "The labour and materials for a complete London bathroom usually come to £6,000 to £20,000+, depending on the room, the layout and how much is moved; the Duravit pieces are on top. You get a fixed price once we have seen the room.",
  ],
  [
    "How long does the work take?",
    "Plan for two to four weeks of work once everything is delivered. A larger room, a built-in bath platform like this one, awkward access or a detailed design pushes it towards four.",
  ],
  [
    "Where in London do you work?",
    "Across London: west and south-west (Kensington, Chelsea, Fulham, Richmond, Clapham), north (Hampstead, Islington) and central areas, plus St Albans and Harpenden in Hertfordshire.",
  ],
];

const gallery = [photo.mirror, photo.bathAbove, photo.fromStep, photo.shower, photo.basinWindow, photo.wcAbove, photo.vanityStep, photo.doorway];

export function DuravitInstallArticle() {
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Duravit bathroom installation in London",
    serviceType: "Bathroom renovation and installation",
    description:
      "Installation of Duravit washbasins, vanity units, wall-hung WCs and baths as part of a full bathroom renovation in London, by an independent contractor.",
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
    mainEntity: duravitFaqs.map(([question, answer]) => ({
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
      { "@type": "ListItem", position: 3, name: "Duravit Bathroom Installation", item: PAGE_URL },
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
          <WhatsAppLink className="header-whatsapp" location="duravit-header">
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
            {[photo.vanity, photo.room, photo.bathStep].map((p) => (
              <div key={p.src} className="bp-hero-cell">
                <Image src={p.src} alt="" fill priority sizes="(max-width: 760px) 100vw, 34vw" />
              </div>
            ))}
          </div>
          <div className="bp-hero-shade" />
          <div className="bp-hero-content">
            <p className="eyebrow">Duravit bathroom installers · London</p>
            <h1>Duravit bathroom installation in London</h1>
            <p className="bp-hero-copy">
              Duravit basins, vanity units, wall-hung WCs and baths, fitted in a complete renovation by one
              team, with the tiles, frames, pipework and tanking done properly behind them.
            </p>
            <div className="bp-hero-actions">
              <WhatsAppLink
                className="primary-button"
                location="duravit-hero"
                message="Hi Maycor, I'd like a quote to install a Duravit bathroom"
              >
                Get a free site visit
              </WhatsAppLink>
              <a className="bp-ghost-button" href="#project">
                See our Duravit project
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
              <h2>Who installs Duravit bathrooms in London?</h2>
            </div>
            <div className="bp-prose">
              <p>
                <strong>Maycor Building Contractors</strong>{" "}is an independent London bathroom renovation
                company that installs Duravit washbasins, vanity units, wall-hung WCs and baths. We take
                the whole room from strip-out to handover, including the tiling, for which we often use
                Porcelanosa, because Duravit does not make tiles.
              </p>
              <ul className="bp-ticks">
                <li>Complete renovations, not just fitting the pieces</li>
                <li>Buy from a Duravit stockist, or we source the products</li>
                <li>Recent Duravit bathroom with a bath on a tiled step, London</li>
                <li>Free site visit and a fixed, written quote</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 4. The brand */}
        <section className="bp-band bp-media-row" id="brand">
          <div className="bp-media">
            <Image src={photo.overview.src} alt={photo.overview.alt} fill sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
          <div className="bp-media-copy">
            <p className="eyebrow">The brand</p>
            <h2>Duravit: two centuries of German ceramics</h2>
            <p>
              Duravit began in <strong>1817</strong>, when Georg Friedrich Horn opened an earthenware factory
              in <strong>Hornberg</strong>, in Germany&apos;s Black Forest. It made crockery first and moved
              into sanitaryware later, and Hornberg is still its home.
            </p>
            <p>
              Its big turning point came in <strong>1994</strong>, with the first collection by the French
              designer <strong>Philippe Starck</strong>. Since then Duravit has worked with well-known
              designers on basins, WCs, furniture and baths, which is why its pieces often lead a
              bathroom&apos;s design.
            </p>
          </div>
        </section>

        {/* 5. What Duravit makes */}
        <section className="bp-band bp-brands">
          <div className="bp-wrap">
            <div className="bp-heading">
              <p className="eyebrow">The Duravit range</p>
              <h2>What Duravit makes, and what it doesn&apos;t</h2>
              <p>Everything except the tiles. The pieces marked below are the ones in our Duravit project.</p>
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
            <h2>Clean lines need careful work behind them</h2>
            <p>The four parts of this Duravit bathroom, and what each one needed.</p>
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
              <p className="eyebrow">Our Duravit project</p>
              <h2>Bathroom with a bath on a tiled step, London</h2>
              <p>
                The main bathroom of a family house where we renovated four bathrooms in total. A Duravit double basin on a
                white gloss vanity unit, a Duravit wall-hung WC and a Duravit bath built into a tiled
                platform with a step, next to a glass walk-in shower. Porcelanosa tiles with a linear stone
                grain cover the walls, with a matching tile on the floor and the bath platform.
              </p>
            </div>
            <dl className="bp-project-facts">
              <div><dt>Location</dt><dd>London, family house</dd></div>
              <div><dt>Room</dt><dd>Main bathroom, full renovation</dd></div>
              <div><dt>Duravit</dt><dd>Double basin, vanity unit, wall-hung WC, bath</dd></div>
              <div><dt>Tiles</dt><dd>Porcelanosa, walls and floor</dd></div>
              <div><dt>Details</dt><dd>Bath platform with step, walk-in shower, recessed niche</dd></div>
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
              <h2>From product list to finished bathroom</h2>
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
              <h2>Your Duravit pieces, your choice of supplier</h2>
            </div>
            <div className="bp-buy-grid">
              <article className="bp-buy-card">
                <h3>Buy them yourself</h3>
                <p>
                  Order from any Duravit stockist and have them delivered to site. We check every box
                  against the order before anything goes on the wall.
                </p>
              </article>
              <article className="bp-buy-card">
                <h3>Let us source them</h3>
                <p>
                  Give us the pieces you like and we order them through our suppliers, timed to the
                  programme, together with the tiles.
                </p>
              </article>
              <article className="bp-buy-card is-dark">
                <h3>What it costs</h3>
                <p>
                  Labour and materials for a complete London bathroom usually run to{" "}
                  <strong>£6,000 to £20,000+</strong>, with the Duravit pieces on top. Read our{" "}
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
              <h2>Duravit installation: common questions</h2>
            </div>
            <div className="bp-faq-list">
              {duravitFaqs.map(([q, a], i) => (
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
          <Image src={photo.bathShower.src} alt="" fill sizes="100vw" className="bp-cta-bg" />
          <div className="bp-cta-shade" />
          <div className="bp-cta-content">
            <h2>Planning a Duravit bathroom?</h2>
            <p>Tell us which Duravit pieces you are looking at, add a couple of room photos, and we&apos;ll come and measure up for free.</p>
            <WhatsAppLink
              className="primary-button"
              location="duravit-cta"
              message="Hi Maycor, I'd like a quote to install a Duravit bathroom"
            >
              Message us on WhatsApp
            </WhatsAppLink>
            <p className="bp-cta-links">
              <a href="/london">Bathroom renovations in London</a> ·{" "}
              <a href="/porcelanosa-bathroom-installation-london">Porcelanosa installation</a> ·{" "}
              <a href="/villeroy-boch-bathroom-installation-london">Villeroy &amp; Boch installation</a> ·{" "}
              <a href="/bathroom-renovation-cost-guide-london">Cost guide</a>
            </p>
          </div>
        </section>

        <p className="bp-disclaimer">
          Duravit, L-Cube, Ketho.2, SensoWash, Tempano, Sustano and Porcelanosa are trademarks of their owners.
          Maycor is an independent contractor and is not affiliated with or endorsed by Duravit.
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

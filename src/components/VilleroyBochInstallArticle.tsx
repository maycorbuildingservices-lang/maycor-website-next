import Image from "next/image";
import { WhatsAppLink } from "./WhatsAppLink";

/*
 * Villeroy & Boch brand page (2026-11-28), built on the full-width brand-page template (bp-*).
 * Copy is written fresh for this brand: do not paste paragraphs from the Porcelanosa page.
 *
 * Proof job: the black feature-wall shower room, one of four bathrooms Maycor renovated in the
 * same London house (photos and video 2026-07-26). Victor confirmed 2026-11-28 that in THIS room
 * the washbasin and vanity, the shower tray and the wall and floor tiles are Villeroy & Boch.
 * The WC is NOT: the seat is stamped GROHE and the flush plate is Grohe (seen in the photos), so
 * the page names the WC and plate as Grohe. Collection names are not confirmed, so none are named. The mirror, pendant
 * light, brassware and towel rail are not claimed as Villeroy & Boch. The area of the house is
 * not recorded anywhere, so the page says "London" only.
 *
 * Images: 5 enhanced photos + 8 frames taken from the walkthrough video (new images, not on
 * any other page). Enhancement = light white balance, local contrast, gentle sharpening.
 *
 * Brand facts checked 2026-11-28 (Wikipedia, villeroy-boch.co.uk history, press on the Ideal
 * Standard deal): origins 1748 with François Boch in Audun-le-Tiche, Lorraine; merger with
 * Nicolas Villeroy's business in 1836; Mettlach abbey bought 1809, still the head office;
 * acquisition of Ideal Standard completed early 2024. Technology names are V&B's own terms.
 */

const PAGE_URL = "https://bathroom-renovations.maycor.co.uk/villeroy-boch-bathroom-installation-london";
const IMG = "/images/villeroy-boch";

const photo = {
  room: { src: `${IMG}/villeroy-boch-shower-room-london.jpg`, alt: "Shower room with a Villeroy & Boch basin on a curved matt black vanity, wall-hung WC and walk-in shower, dark glazed feature wall behind" },
  fullView: { src: `${IMG}/villeroy-boch-bathroom-full-view.jpg`, alt: "Full view of the Villeroy & Boch shower room: black vanity, oval brass mirror, wall-hung WC and frameless walk-in shower" },
  doorway: { src: `${IMG}/villeroy-boch-bathroom-from-doorway.jpg`, alt: "The shower room seen from the doorway, black vanity and wall-hung WC centred on the dark tiled feature wall" },
  vanityWall: { src: `${IMG}/villeroy-boch-vanity-wc-feature-wall.jpg`, alt: "Villeroy & Boch basin and black vanity on chrome legs beside the wall-hung WC, tall tiled niche in the feature wall" },
  mirror: { src: `${IMG}/villeroy-boch-oval-mirror-pendant.jpg`, alt: "Oval brass-framed mirror and glass pendant light above the Villeroy & Boch basin, tiled niche alongside" },
  basinNiche: { src: `${IMG}/villeroy-boch-basin-tiled-niche.jpg`, alt: "Close view of the Villeroy & Boch washbasin with a recessed niche tiled in the same light porcelain" },
  fromAbove: { src: `${IMG}/villeroy-boch-basin-and-wc-from-above.jpg`, alt: "Villeroy & Boch basin and black vanity seen from above, wall-hung WC and floor tiles alongside" },
  basinWcShower: { src: `${IMG}/villeroy-boch-basin-wc-walk-in-shower.jpg`, alt: "Basin, wall-hung WC and walk-in shower in a row, LED-lit niche glowing inside the shower" },
  wcShower: { src: `${IMG}/grohe-wall-hung-wc-walk-in-shower.jpg`, alt: "Grohe wall-hung WC and chrome flush plate beside the walk-in shower and heated towel rail" },
  wcRail: { src: `${IMG}/wall-hung-wc-glass-panel-towel-rail.jpg`, alt: "Wall-hung WC, frameless glass panel and chrome ladder towel rail, rainfall shower head above" },
  wcNiche: { src: `${IMG}/wall-hung-wc-dark-tiled-niche.jpg`, alt: "Wall-hung WC under a tall niche set into the dark glazed tiles, walk-in shower alongside" },
  shower: { src: `${IMG}/villeroy-boch-walk-in-shower-lit-niche.jpg`, alt: "Walk-in shower with a Villeroy & Boch shower tray, rainfall head, concealed valve and LED-lit niche" },
  tray: { src: `${IMG}/villeroy-boch-shower-tray-handset.jpg`, alt: "Low Villeroy & Boch shower tray with square grate, fixed glass panel and slim handset on the wall" },
};

const keyFacts = [
  ["1748", "Roots in Lorraine, France"],
  ["Mettlach", "Head office in a former abbey, Germany"],
  ["275+ years", "One of the oldest ceramics makers"],
  ["3 parts", "Basin, tray and tiles in our project"],
  ["Free", "Site visit and fixed quote"],
];

const technologies = [
  { name: "CeramicPlus", what: "A finish fired onto the ceramic so water runs off and limescale and dirt are easier to wipe away." },
  { name: "DirectFlush", what: "A rimless WC bowl with no hidden rim, so the flush reaches the whole bowl and cleaning is quick." },
  { name: "TitanCeram", what: "A stronger ceramic, with titanium dioxide in the mix, that allows thinner edges and crisper basin shapes." },
  { name: "Quaryl", what: "A quartz and acrylic material for baths and shower trays that feels warm and holds the heat." },
  { name: "SupraFix", what: "A concealed fixing system that hangs a WC from above, with no visible bolts on the side of the pan." },
  { name: "Ideal Standard", what: "Part of the Villeroy & Boch Group since early 2024, which made it one of Europe's largest bathroom makers." },
];

const installRows = [
  {
    id: "wc",
    eyebrow: "Wall-hung WCs",
    title: "The frame inside the wall carries the whole WC",
    text: "A floating WC looks light, but it hangs on a steel frame hidden in the wall. We fix the frame to the structure at first fix, set the pan height you want, and line up the flush plate with the tile joints before any board goes on.",
    checks: ["Frame fixed to the floor and the wall", "Pan height agreed with you", "Flush plate centred on the tiles", "Access kept to the cistern for servicing"],
    image: photo.wcRail,
  },
  {
    id: "basin",
    eyebrow: "Basins and vanity units",
    title: "Get the waste and supply right before the vanity arrives",
    text: "A freestanding vanity on legs hides nothing, so the waste and the supply have to come out of the wall exactly where the unit needs them. We take the positions from the product drawing at first fix, then fit the basin, seal it and test it.",
    checks: ["Pipe positions taken from the drawing", "Tap holes and overflow checked", "Unit set level and square to the wall", "Basin sealed and leak-tested"],
    image: photo.fullView,
  },
  {
    id: "shower",
    eyebrow: "Walk-in showers and trays",
    title: "A walk-in shower depends on what is under the tiles",
    text: "A low tray only works if it sits fully supported, dead level and with the waste where it should be. Around it we tank the walls and floor of the wet area, so water that gets past the grout can never reach the structure.",
    checks: ["Tray bedded on a solid, level base", "Wet area fully tanked", "Glass panel fixed plumb, joints siliconed", "Valve depth matched to the finished tile"],
    image: photo.shower,
  },
  {
    id: "tiles",
    eyebrow: "Tiles and niches",
    title: "Niches and feature walls are planned, not cut in afterwards",
    text: "Recessed niches look built-in when their edges fall on the tile joints. We set out the feature wall and the niches together, frame the recesses at first fix, and wire the LED strips before the boards and tiles go on.",
    checks: ["Tile layout drawn before framing", "Niche edges on the tile joints", "LED lighting wired at first fix", "Clean mitred or trimmed edges"],
    image: photo.wcNiche,
  },
];

const process = [
  ["Free site visit", "We look at the room, the walls, the floor and the pipework, and talk through the look you want."],
  ["Choosing products", "You pick your Villeroy & Boch pieces; we check sizes, pipe positions and what the room needs."],
  ["Fixed quote", "A written scope of works with what is included and anything that could change the price."],
  ["First fix", "Strip-out, frames, pipework, electrics and tanking, all checked before the walls are closed."],
  ["Finish and handover", "Tiling, fitting, sealing and decorating, then we go through the room with you."],
];

export const villeroyBochFaqs: [string, string][] = [
  [
    "Are you an official Villeroy & Boch installer?",
    "No. Maycor is an independent London bathroom renovation company and is not appointed by Villeroy & Boch. We install Villeroy & Boch washbasins, vanity units, wall-hung WCs, shower trays and tiles as part of full bathroom renovations.",
  ],
  [
    "Can I buy the Villeroy & Boch products myself?",
    "Yes. You can buy from any Villeroy & Boch stockist or bathroom showroom and we install them. Send us the product list or the drawings early, so we can set the pipe and frame positions before the walls are closed.",
  ],
  [
    "Can you supply the Villeroy & Boch products as well?",
    "Yes, we can source them through our suppliers, so one company deals with the products and the installation.",
  ],
  [
    "Can you install a rimless (DirectFlush) wall-hung WC?",
    "Yes. Rimless and standard wall-hung WCs both hang on a concealed frame. We fix the frame at first fix, set the height and fit the pan and flush plate once the tiling is done.",
  ],
  [
    "Is Ideal Standard part of Villeroy & Boch?",
    "Yes. Villeroy & Boch completed the purchase of Ideal Standard in early 2024. The two brands are sold separately, and we install both.",
  ],
  [
    "Do you renovate the whole bathroom or only fit the products?",
    "The whole room: strip-out, plumbing, electrics, tanking, tiling, fitting, decorating and waste removal, managed by one team from start to finish.",
  ],
  [
    "How much does a Villeroy & Boch bathroom cost to install in London?",
    "It depends on the size of the room, the layout and the products. As a guide, a full bathroom renovation in London is typically £6,000 to £20,000+ for the work, plus the products. We give a fixed quote after a free site visit.",
  ],
  [
    "How long does the installation take?",
    "Usually two to four weeks on site once the products have arrived. A small shower room is at the shorter end; a larger room, difficult access or a complex design takes longer. The quote sets out the programme.",
  ],
  [
    "Which areas do you cover?",
    "Most of London, including Kensington, Chelsea, Fulham, Clapham, Notting Hill, Hampstead, Islington and Wandsworth, plus St Albans and Harpenden.",
  ],
];

const gallery = [photo.mirror, photo.vanityWall, photo.tray, photo.basinNiche, photo.fromAbove, photo.wcShower, photo.doorway, photo.basinWcShower];

export function VilleroyBochInstallArticle() {
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Villeroy & Boch bathroom installation in London",
    serviceType: "Bathroom renovation and installation",
    description:
      "Installation of Villeroy & Boch washbasins, vanity units, wall-hung WCs, shower trays and tiles as part of a full bathroom renovation in London, by an independent contractor.",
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
    mainEntity: villeroyBochFaqs.map(([question, answer]) => ({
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
      { "@type": "ListItem", position: 3, name: "Villeroy & Boch Bathroom Installation", item: PAGE_URL },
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
          <WhatsAppLink className="header-whatsapp" location="villeroy-boch-header">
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
            {[photo.room, photo.shower, photo.mirror].map((p) => (
              <div key={p.src} className="bp-hero-cell">
                <Image src={p.src} alt="" fill priority sizes="(max-width: 760px) 100vw, 34vw" />
              </div>
            ))}
          </div>
          <div className="bp-hero-shade" />
          <div className="bp-hero-content">
            <p className="eyebrow">Villeroy &amp; Boch bathroom fitters · London</p>
            <h1>Villeroy &amp; Boch bathroom installation in London</h1>
            <p className="bp-hero-copy">
              Basins, vanity units, wall-hung WCs, shower trays and tiles from Villeroy &amp; Boch, fitted
              as part of a complete bathroom renovation by one London team.
            </p>
            <div className="bp-hero-actions">
              <WhatsAppLink
                className="primary-button"
                location="villeroy-boch-hero"
                message="Hi Maycor, I'd like a quote to install a Villeroy & Boch bathroom"
              >
                Get a free site visit
              </WhatsAppLink>
              <a className="bp-ghost-button" href="#project">
                See our Villeroy &amp; Boch project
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
              <h2>Who fits Villeroy &amp; Boch bathrooms in London?</h2>
            </div>
            <div className="bp-prose">
              <p>
                <strong>Maycor Building Contractors</strong>{" "}is an independent bathroom renovation company in
                London that fits Villeroy &amp; Boch washbasins and vanity units, rimless and standard
                wall-hung WCs, shower trays and wall and floor tiles. We also build everything behind them:
                frames, pipework, tanking and lighting.
              </p>
              <ul className="bp-ticks">
                <li>One team for the whole room, from strip-out to the last bead of silicone</li>
                <li>You buy from a stockist, or we source the products for you</li>
                <li>Recent Villeroy &amp; Boch shower room in a four-bathroom London house</li>
                <li>Free site visit and a fixed, written quote</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 4. The brand */}
        <section className="bp-band bp-media-row" id="brand">
          <div className="bp-media">
            <Image src={photo.basinWcShower.src} alt={photo.basinWcShower.alt} fill sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
          <div className="bp-media-copy">
            <p className="eyebrow">The brand</p>
            <h2>Villeroy &amp; Boch: 275 years of ceramics</h2>
            <p>
              The story starts in <strong>1748</strong>, when the iron founder François Boch and his sons began
              making pottery in Audun-le-Tiche, in Lorraine. In <strong>1836</strong>{" "}the Boch family joined
              forces with the business of Nicolas Villeroy, and Villeroy &amp; Boch was born.
            </p>
            <p>
              Since 1809 the company has been based in a former Benedictine abbey in{" "}
              <strong>Mettlach, Germany</strong>, and the founding families are still among its main shareholders.
              Today it makes bathrooms and tableware, and since 2024 the group also includes{" "}
              <strong>Ideal Standard</strong>.
            </p>
          </div>
        </section>

        {/* 5. Technologies explained */}
        <section className="bp-band bp-brands">
          <div className="bp-wrap">
            <div className="bp-heading">
              <p className="eyebrow">Villeroy &amp; Boch terms, explained</p>
              <h2>What the product names mean</h2>
              <p>The words you will see in a Villeroy &amp; Boch brochure, in plain English.</p>
            </div>
            <div className="bp-brand-grid">
              {technologies.map((t) => (
                <article key={t.name} className="bp-brand-card">
                  <h3>{t.name}</h3>
                  <p>{t.what}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Installation */}
        <section className="bp-install" id="install">
          <div className="bp-wrap bp-heading">
            <p className="eyebrow">How we fit it</p>
            <h2>The quality you see starts in the wall</h2>
            <p>Four parts of a Villeroy &amp; Boch bathroom, and the work behind each one.</p>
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
              <p className="eyebrow">Our Villeroy &amp; Boch project</p>
              <h2>Black feature-wall shower room, London</h2>
              <p>
                One of four bathrooms we renovated in the same family house. A Villeroy &amp; Boch basin on a
                curved matt black vanity and a low Villeroy &amp; Boch shower tray sit against a wall of dark
                glazed tiles. Light marble-effect tiles cover everything else. The wall-hung WC and flush
                plate are by Grohe. An oval brass mirror, a glass
                pendant light and two LED-lit niches give the room its warmth.
              </p>
            </div>
            <dl className="bp-project-facts">
              <div><dt>Location</dt><dd>London, family house</dd></div>
              <div><dt>Room</dt><dd>Shower room, full renovation</dd></div>
              <div><dt>Villeroy &amp; Boch</dt><dd>Basin and vanity, shower tray, wall and floor tiles</dd></div>
              <div><dt>Also fitted</dt><dd>Grohe wall-hung WC and flush plate</dd></div>
              <div><dt>Details</dt><dd>Walk-in shower, concealed valve, LED niches, tiled recesses</dd></div>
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
              <h2>Five steps to a finished room</h2>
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
              <p className="eyebrow">Products and price</p>
              <h2>Buy them yourself, or let us source them</h2>
            </div>
            <div className="bp-buy-grid">
              <article className="bp-buy-card">
                <h3>From a stockist</h3>
                <p>
                  Choose at a bathroom showroom or online and have the products delivered to site. We check
                  the order against the room before anything is opened.
                </p>
              </article>
              <article className="bp-buy-card">
                <h3>Through us</h3>
                <p>
                  Tell us the pieces you like and we source them through our suppliers, with delivery timed
                  to the programme.
                </p>
              </article>
              <article className="bp-buy-card is-dark">
                <h3>What it costs</h3>
                <p>
                  A full bathroom renovation in London is typically <strong>£6,000 to £20,000+</strong> for the
                  work, plus the products. More detail in our{" "}
                  <a href="/bathroom-renovation-cost-guide-london">London bathroom cost guide</a>.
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
              <h2>Villeroy &amp; Boch installation: your questions answered</h2>
            </div>
            <div className="bp-faq-list">
              {villeroyBochFaqs.map(([q, a], i) => (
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
          <Image src={photo.wcNiche.src} alt="" fill sizes="100vw" className="bp-cta-bg" />
          <div className="bp-cta-shade" />
          <div className="bp-cta-content">
            <h2>Planning a Villeroy &amp; Boch bathroom?</h2>
            <p>Send us the products you like and a few photos of the room, and we&apos;ll book a free site visit.</p>
            <WhatsAppLink
              className="primary-button"
              location="villeroy-boch-cta"
              message="Hi Maycor, I'd like a quote to install a Villeroy & Boch bathroom"
            >
              Message us on WhatsApp
            </WhatsAppLink>
            <p className="bp-cta-links">
              <a href="/london">Bathroom renovations in London</a> ·{" "}
              <a href="/porcelanosa-bathroom-installation-london">Porcelanosa installation</a> ·{" "}
              <a href="/duravit-bathroom-installation-london">Duravit installation</a> ·{" "}
              <a href="/lefroy-brooks-bathroom-installation-london">Lefroy Brooks installation</a> ·{" "}
              <a href="/bathroom-renovation-cost-guide-london">Cost guide</a> ·{" "}
              <a href="/grohe-bathroom-installation-london">Grohe installation</a>
            </p>
          </div>
        </section>

        <p className="bp-disclaimer">
          Villeroy &amp; Boch, CeramicPlus, DirectFlush, TitanCeram, Quaryl, SupraFix and Ideal Standard are
          trademarks of their owners. Maycor is an independent contractor and is not affiliated with or endorsed
          by Villeroy &amp; Boch.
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

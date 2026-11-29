import Image from "next/image";
import { WhatsAppLink } from "./WhatsAppLink";

/*
 * Porcelanosa brand page, v2 (2026-11-28): full-width layout.
 * Four layers on one page: the brand (verified facts only), how each product is installed
 * (our trade knowledge), proof (a real Maycor job) and the practical part (buying, cost, FAQ).
 *
 * Proof job: Jay Jennings' shower room, Clapham Common SW4. Porcelanosa wall and floor tiles,
 * vanity furniture and much of the first-fix material (confirmed by Victor 2026-11-28).
 * Victor confirmed 2026-11-28 he has installed products from all eight group companies.
 * Only the tiles and the vanity are named as Porcelanosa in captions; the brassware, mirror
 * and towel rail are not claimed as Porcelanosa.
 *
 * Brand facts checked 2026-11-28 (en/es Wikipedia + press): founded 1973 in Vila-real
 * (Castellón) by José Soriano and the brothers Héctor and Manuel Colonques; pioneered
 * white-body tiles, hence the name; eight group companies; KRION = about two-thirds natural
 * minerals (alumina trihydrate) bound with resin. Keep claims to these unless re-verified.
 */

const PAGE_URL = "https://bathroom-renovations.maycor.co.uk/porcelanosa-bathroom-installation-london";
const IMG = "/images/porcelanosa";

const photo = {
  room: { src: `${IMG}/porcelanosa-shower-room-clapham.jpg`, alt: "Clapham shower room finished in Porcelanosa large-format tiles with a black wall-hung vanity and backlit round mirror" },
  shower: { src: `${IMG}/porcelanosa-tiled-walk-in-shower-clapham.jpg`, alt: "Walk-in shower tiled floor to ceiling in Porcelanosa large-format porcelain, matte black rainfall head and concealed valve" },
  vanityRail: { src: `${IMG}/vanity-mirror-towel-rail-clapham.jpg`, alt: "Porcelanosa wall-hung vanity, backlit round mirror and black towel rail against Porcelanosa wall tiles" },
  vanity: { src: `${IMG}/porcelanosa-tiles-black-vanity-clapham.jpg`, alt: "Ribbed black Porcelanosa vanity unit with white basin, fixed to a tiled wall" },
  vanityTiles: { src: `${IMG}/vanity-large-format-tiles-clapham.jpg`, alt: "Vanity and mirror set against Porcelanosa stone-effect large-format wall tiles" },
  window: { src: `${IMG}/sash-window-tiled-wall-clapham.jpg`, alt: "Sash window set into a fully tiled wall, large-format tiles cut neatly around the reveal" },
  enclosure: { src: `${IMG}/shower-enclosure-large-format-tiles-clapham.jpg`, alt: "Black-framed shower enclosure over a low-profile tray, with a recessed niche in the tiled wall" },
  enclosureFittings: { src: `${IMG}/black-shower-enclosure-clapham.jpg`, alt: "Shower enclosure with matte black fittings and concealed shower valve on a tiled wall" },
  niche: { src: `${IMG}/tiled-shower-niche-led-clapham.jpg`, alt: "Recessed shower niche with LED strip, set flush into large-format tiling" },
  mirror: { src: `${IMG}/backlit-mirror-towel-rail-clapham.jpg`, alt: "Backlit round mirror and black heated towel rail above the wall-hung basin" },
  door: { src: `${IMG}/towel-rail-panelled-door-clapham.jpg`, alt: "Black towel rail beside the panelled door, Porcelanosa floor tiles running through" },
  doorway: { src: `${IMG}/shower-room-from-doorway-clapham.jpg`, alt: "Shower room seen from the doorway: WC, glass screen and Porcelanosa tiling" },
  landing: { src: `${IMG}/shower-room-from-landing-clapham.jpg`, alt: "Looking from the landing into the finished Porcelanosa shower room" },
};

const keyFacts = [
  ["1973", "Founded in Vila-real, Spain"],
  ["8", "Companies in the Porcelanosa Group"],
  ["All 8", "Group brands we install"],
  ["2 ways", "Showroom or our trade account"],
  ["Free", "Site visit and fixed quote"],
];

const groupBrands = [
  { name: "Porcelanosa", what: "Ceramic and porcelain wall and floor tiles, including large-format XLIGHT slabs.", installs: true },
  { name: "Noken", what: "The group's bathroom brand: WCs, basins, baths, showers and taps.", installs: true },
  { name: "KRION", what: "Solid surface for shower trays, basins and worktops.", installs: true },
  { name: "Gamadecor", what: "Bathroom furniture, vanity units and storage, plus kitchens.", installs: true },
  { name: "Butech", what: "Installation systems: adhesives, mortars, profiles and waterproofing.", installs: true },
  { name: "L'Antic Colonial", what: "Natural stone, marble, mosaics and wood.", installs: true },
  { name: "Venis", what: "Ceramic wall and floor tiles.", installs: true },
  { name: "Urbatek", what: "Technical porcelain for architecture, inside and out.", installs: true },
];

const installRows = [
  {
    id: "tiles",
    eyebrow: "Porcelanosa tiles",
    title: "Large-format tiles need a flat, sound wall",
    text: "Big porcelain tiles show every bump. Before tiling we check the walls and floor with a long straight edge and correct them. Then we choose the adhesive for the tile and the base, and make sure each tile is fully bedded with no hollow spots.",
    checks: ["Walls and floor flattened first", "Full adhesive cover, back-buttered tiles", "Levelling clips on big formats", "Layout set out so cuts fall where you won't see them"],
    image: photo.window,
  },
  {
    id: "krion",
    eyebrow: "KRION shower trays",
    title: "A tray is only as good as the bed under it",
    text: "KRION is made mostly of natural minerals bound with resin, so it is warm to the touch, non-porous and can be repaired. A tray must sit fully supported and level, with the waste in the right place, and the area around it tanked before any tile goes on.",
    checks: ["Fully supported, level bed", "Waste position set at first fix", "Wet area tanked before tiling", "Silicone joints that stay watertight"],
    image: photo.enclosure,
  },
  {
    id: "noken",
    eyebrow: "Noken sanitaryware and taps",
    title: "Concealed fittings are decided before the walls close",
    text: "Concealed valves, wall-hung WCs and built-in frames sit inside the wall. Their depth and height are fixed at first fix, so we agree the positions with you, test the pipework under pressure, and only then board and tile.",
    checks: ["Valve depth checked against the finished tile", "Frames fixed for wall-hung WCs and basins", "Pipework pressure-tested before boarding", "Access kept where servicing is needed"],
    image: photo.enclosureFittings,
  },
  {
    id: "gamadecor",
    eyebrow: "Gamadecor furniture",
    title: "Wall-hung furniture needs solid fixing",
    text: "A loaded vanity unit puts real weight on a wall. We add timber noggins or a backing board at first fix, so the unit hangs level and stays there, and run the waste and supply so they hide neatly inside it.",
    checks: ["Backing fixed before boarding", "Waste and supply hidden in the unit", "Unit set level with the tile lines", "Basin sealed and tested"],
    image: photo.vanity,
  },
];

const process = [
  ["Free site visit", "We see the room, check access, services and walls, and talk through the products you like."],
  ["Product list", "You choose at the showroom, or we order through our trade account. We check sizes and quantities."],
  ["Fixed quote", "A clear scope of works with what is included and what could change the cost."],
  ["First fix", "Strip-out, pipework, electrics, backing and waterproofing, all checked before boarding."],
  ["Finish", "Tiling, fitting and decorating, then a final check with you at handover."],
];

export const porcelanosaFaqs: [string, string][] = [
  [
    "Are you an official Porcelanosa installer?",
    "No. Maycor is an independent bathroom renovation contractor, not part of or appointed by Porcelanosa Group. We install products from all eight Porcelanosa Group companies, including Porcelanosa tiles, Noken, KRION, Gamadecor and Butech, for clients across London.",
  ],
  [
    "Can I buy the products at the Porcelanosa showroom myself?",
    "Yes. Many clients choose and buy at a Porcelanosa showroom, such as Hanover Square in Mayfair, and we install everything. Send us the product list early so we can check sizes, quantities and what the room needs behind the finish.",
  ],
  [
    "Can you order the Porcelanosa products for me?",
    "Yes. We can order through our trade account, so you deal with one company for the products and the installation.",
  ],
  [
    "Do you do the whole bathroom, or only the tiling?",
    "The whole room: strip-out, plumbing, electrics, waterproofing, tiling, fitting the sanitaryware and furniture, decorating and waste removal, run by one team.",
  ],
  [
    "Can you install large-format and XLIGHT tiles?",
    "Yes. Large formats need flat walls and floors, the right adhesive, full cover and careful handling. We plan the layout and the preparation before the tiles arrive.",
  ],
  [
    "Can you fit a KRION shower tray or basin?",
    "Yes. We prepare a fully supported, level bed with the waste in the right place, tank the wet area and fit the tray before tiling around it.",
  ],
  [
    "How much does a Porcelanosa bathroom installation cost in London?",
    "It depends on the room size, the layout and the products. As a guide, a full London bathroom renovation is typically £6,000 to £20,000+ for the work, plus the products. A fixed quote follows a free site visit.",
  ],
  [
    "How long does a Porcelanosa bathroom take to install?",
    "Most full bathrooms take two to four weeks on site once the products are delivered, depending on the size of the room, access and how complex the design is. We confirm the programme in the quote.",
  ],
  [
    "Which areas do you cover?",
    "Most of London, including Kensington, Chelsea, Fulham, Clapham, Notting Hill, Hampstead, Clerkenwell and Islington, plus St Albans and Harpenden.",
  ],
];

const gallery = [photo.mirror, photo.shower, photo.niche, photo.vanityTiles, photo.door, photo.doorway, photo.enclosure, photo.landing];

export function PorcelanosaInstallArticle() {
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Porcelanosa bathroom installation in London",
    serviceType: "Bathroom renovation and installation",
    description:
      "Installation of Porcelanosa tiles, Noken sanitaryware and taps, KRION solid surfaces and Gamadecor furniture as part of a full bathroom renovation in London, by an independent contractor.",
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
    mainEntity: porcelanosaFaqs.map(([question, answer]) => ({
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
      { "@type": "ListItem", position: 3, name: "Porcelanosa Bathroom Installation", item: PAGE_URL },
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
          <WhatsAppLink className="header-whatsapp" location="porcelanosa-header">
            WhatsApp
          </WhatsAppLink>
          <a className="header-call" href="/london#estimate">
            Get My Estimate
          </a>
        </div>
      </header>

      <main id="top" className="bp-page">
        {/* 1. Hero: three real photos side by side make a panoramic band on desktop */}
        <section className="bp-hero">
          <div className="bp-hero-strip" aria-hidden="true">
            {[photo.room, photo.shower, photo.vanityRail].map((p) => (
              <div key={p.src} className="bp-hero-cell">
                <Image src={p.src} alt="" fill priority sizes="(max-width: 760px) 100vw, 34vw" />
              </div>
            ))}
          </div>
          <div className="bp-hero-shade" />
          <div className="bp-hero-content">
            <p className="eyebrow">Porcelanosa bathroom installers · London</p>
            <h1>Porcelanosa bathroom installation in London</h1>
            <p className="bp-hero-copy">
              Porcelanosa tiles, Noken, KRION and Gamadecor, installed by one team from strip-out to
              handover. Buy at the showroom, or we order through our trade account.
            </p>
            <div className="bp-hero-actions">
              <WhatsAppLink
                className="primary-button"
                location="porcelanosa-hero"
                message="Hi Maycor, I'd like a quote to install a Porcelanosa bathroom"
              >
                Get a free site visit
              </WhatsAppLink>
              <a className="bp-ghost-button" href="#project">
                See our Porcelanosa project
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

        {/* 3. Short answer, written to be quoted */}
        <section className="bp-band bp-answer">
          <div className="bp-wrap bp-split-text">
            <div>
              <p className="eyebrow">In short</p>
              <h2>Who installs Porcelanosa bathrooms in London?</h2>
            </div>
            <div className="bp-prose">
              <p>
                <strong>Maycor Building Contractors</strong>{" "}is an independent London bathroom renovation
                company that installs Porcelanosa Group products. That covers Porcelanosa wall and floor tiles,
                Noken sanitaryware and taps, KRION shower trays and basins, Gamadecor vanity units, Butech
                adhesives and waterproofing, and stone and tiles from L&apos;Antic Colonial, Venis and Urbatek.
              </p>
              <ul className="bp-ticks">
                <li>Full bathroom renovations, not only tiling</li>
                <li>Products bought by you at the showroom, or ordered by us on our trade account</li>
                <li>Recent Porcelanosa shower room in Clapham Common, SW4</li>
                <li>Free site visit and fixed quote; most of London covered</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 4. The brand */}
        <section className="bp-band bp-media-row" id="brand">
          <div className="bp-media">
            <Image src={photo.vanityTiles.src} alt={photo.vanityTiles.alt} fill sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
          <div className="bp-media-copy">
            <p className="eyebrow">The brand</p>
            <h2>Porcelanosa: from one Spanish tile factory to eight companies</h2>
            <p>
              Porcelanosa was founded in <strong>1973 in Vila-real, Castellón</strong>, in Spain&apos;s tile
              heartland, by José Soriano and the brothers Héctor and Manuel Colonques. Its first tiles were
              made from a white body clay rather than the usual red, and their resemblance to porcelain
              gave the company its name.
            </p>
            <p>
              Today the <strong>Porcelanosa Group</strong> brings together eight companies, from tiles and
              natural stone to sanitaryware, solid surface and furniture, sold in well over a hundred
              countries. In London its flagship showroom is on <strong>Hanover Square in Mayfair</strong>.
            </p>
          </div>
        </section>

        {/* 5. Group companies */}
        <section className="bp-band bp-brands">
          <div className="bp-wrap">
            <div className="bp-heading">
              <p className="eyebrow">The Porcelanosa Group</p>
              <h2>Eight companies, one look</h2>
              <p>We have installed products from all eight of them, from the tiles and stone to the brassware, furniture and the systems behind the finish.</p>
            </div>
            <div className="bp-brand-grid">
              {groupBrands.map((b) => (
                <article key={b.name} className={b.installs ? "bp-brand-card is-installed" : "bp-brand-card"}>
                  <h3>{b.name}</h3>
                  <p>{b.what}</p>
                  {b.installs && <span className="bp-badge">We install</span>}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Installation, alternating image and text */}
        <section className="bp-install" id="install">
          <div className="bp-wrap bp-heading">
            <p className="eyebrow">How we install it</p>
            <h2>Premium products only look right on a well-prepared room</h2>
            <p>What each part of a Porcelanosa bathroom needs, and what we check before moving on.</p>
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

        {/* 7. Proof: the real project */}
        <section className="bp-band bp-project" id="project">
          <div className="bp-wrap bp-project-head">
            <div>
              <p className="eyebrow">Our Porcelanosa project</p>
              <h2>Shower room, Clapham Common SW4</h2>
              <p>
                A full shower room renovation with Porcelanosa large-format tiles from floor to ceiling,
                a Porcelanosa vanity unit and much of the material behind the tiles from the group too.
                Matte black fittings, a recessed niche with LED light and a backlit round mirror finish
                the room.
              </p>
            </div>
            <dl className="bp-project-facts">
              <div><dt>Location</dt><dd>Clapham Common, SW4</dd></div>
              <div><dt>Room</dt><dd>Shower room, full renovation</dd></div>
              <div><dt>Porcelanosa</dt><dd>Wall and floor tiles, vanity unit, first-fix materials</dd></div>
              <div><dt>Details</dt><dd>Walk-in enclosure, LED niche, concealed valve</dd></div>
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
              <h2>From showroom to finished bathroom</h2>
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
              <p className="eyebrow">Buying the products</p>
              <h2>Two ways to buy, one team to install</h2>
            </div>
            <div className="bp-buy-grid">
              <article className="bp-buy-card">
                <h3>You buy at the showroom</h3>
                <p>
                  Choose with Porcelanosa&apos;s designers at a showroom such as Hanover Square, and buy
                  direct. Send us the list and we check sizes, quantities, lead times and what the room
                  needs behind the finish.
                </p>
              </article>
              <article className="bp-buy-card">
                <h3>We order on our trade account</h3>
                <p>
                  Tell us what you like and we order it, so one company handles the products, the
                  delivery and the installation.
                </p>
              </article>
              <article className="bp-buy-card is-dark">
                <h3>What it costs</h3>
                <p>
                  A full London bathroom renovation is typically <strong>£6,000 to £20,000+</strong> for the
                  work, plus the products. See the{" "}
                  <a href="/bathroom-renovation-cost-guide-london">bathroom renovation cost guide</a>.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* 10. FAQ: native details/summary so every answer is in the HTML for search and AI crawlers */}
        <section className="bp-band bp-faq" id="faq">
          <div className="bp-wrap bp-split-text">
            <div>
              <p className="eyebrow">Questions</p>
              <h2>Porcelanosa installation: frequently asked questions</h2>
            </div>
            <div className="bp-faq-list">
              {porcelanosaFaqs.map(([q, a], i) => (
                <details key={q} className="bp-faq-item" open={i === 0}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 11. Closing CTA on a full-width photo */}
        <section className="bp-cta">
          <Image src={photo.mirror.src} alt="" fill sizes="100vw" className="bp-cta-bg" />
          <div className="bp-cta-shade" />
          <div className="bp-cta-content">
            <h2>Planning a Porcelanosa bathroom?</h2>
            <p>Send us your product list and a few photos of the room. We&apos;ll arrange a free site visit.</p>
            <WhatsAppLink
              className="primary-button"
              location="porcelanosa-cta"
              message="Hi Maycor, I'd like a quote to install a Porcelanosa bathroom"
            >
              Message us on WhatsApp
            </WhatsAppLink>
            <p className="bp-cta-links">
              <a href="/london">Bathroom renovations in London</a> ·{" "}
              <a href="/villeroy-boch-bathroom-installation-london">Villeroy &amp; Boch installation</a> ·{" "}
              <a href="/duravit-bathroom-installation-london">Duravit installation</a> ·{" "}
              <a href="/lefroy-brooks-bathroom-installation-london">Lefroy Brooks installation</a> ·{" "}
              <a href="/bathroom-renovation-cost-guide-london">Cost guide</a> ·{" "}
              <a href="/grohe-bathroom-installation-london">Grohe installation</a>
            </p>
          </div>
        </section>

        <p className="bp-disclaimer">
          Porcelanosa, Noken, KRION, Gamadecor, Butech, L&apos;Antic Colonial, Venis, Urbatek and XLIGHT are
          trademarks of Porcelanosa Group. Maycor is an independent contractor and is not affiliated with or
          endorsed by Porcelanosa Group.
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

import Image from "next/image";
import { WhatsAppLink } from "./WhatsAppLink";

/*
 * Grohe brand page (2026-11-29), on the full-width brand-page template (bp-*).
 * Copy written fresh; do not paste paragraphs from the other brand pages.
 *
 * Proof job: the large bathroom with a double vanity on a striped feature wall and a corner shower
 * with marble-effect tiles and a lit niche, one of the four bathrooms Maycor renovated in the same
 * London house as the Villeroy & Boch and Duravit proof rooms (photos 2026-07-26, PXL 094001868 to
 * 094054863; the video 094104420 was ignored on Victor's instruction). Victor confirmed 2026-11-29:
 * everything Grohe supplies in this room is Grohe: the shower (rain head, hand shower, thermostatic
 * control), the wall-hung WC with its concealed cistern and flush plate, and the basin mixers.
 * Tiles, vanity, basins, enclosure, mirrors and lights are not credited to a brand.
 * Area of the house is not recorded, so the page says "London".
 *
 * Images: 12 enhanced photos (9 of them are also in the /london gallery as gallery-extra-111..119,
 * re-processed here) + 3 close-ups cropped from the originals.
 * Brand facts checked 2026-11-29 (Wikipedia, grohe.com corporate): 1936 Friedrich Grohe took over
 * Berkenhoff & Paschedag in Hemer, Germany; renamed Friedrich Grohe Armaturenfabrik 1948; part of
 * LIXIL since 2014; head office Dusseldorf, registered office Hemer. Friedrich was the son of Hans
 * Grohe (founder of hansgrohe); the two are separate companies. Product range from GROHE UK pages.
 */

const PAGE_URL = "https://bathroom-renovations.maycor.co.uk/grohe-bathroom-installation-london";
const IMG = "/images/grohe";

const photo = {
  showerWc: { src: `${IMG}/grohe-shower-and-wall-hung-wc-london.jpg`, alt: "Corner shower with a Grohe rain shower and lit niche beside a Grohe wall-hung WC, marble-effect tiles" },
  basins: { src: `${IMG}/grohe-basin-mixers-double-vanity-striped-wall.jpg`, alt: "Grohe basin mixers on an integrated double basin, dark timber vanity and striped feature wall" },
  thermo: { src: `${IMG}/grohe-thermostatic-shower-marble-effect-tiles.jpg`, alt: "Inside the shower: Grohe rain shower head, thermostatic control and hand shower on marble-effect tiles" },
  window: { src: `${IMG}/grohe-rain-shower-lit-niche-window.jpg`, alt: "Grohe rain shower and lit niche in a glass corner enclosure, with the window and WC beyond" },
  wcShower: { src: `${IMG}/grohe-wall-hung-wc-and-walk-in-shower.jpg`, alt: "Grohe wall-hung WC on a half-height tiled wall next to the glass shower enclosure" },
  plateEnclosure: { src: `${IMG}/grohe-shower-enclosure-flush-plate.jpg`, alt: "Glass shower enclosure and the black Grohe flush plate set in the marble-effect tiles" },
  fromVanity: { src: `${IMG}/grohe-shower-and-wc-from-the-vanity.jpg`, alt: "The Grohe shower and WC seen from the vanity, towel rail in the foreground" },
  room: { src: `${IMG}/grohe-shower-wc-and-double-vanity.jpg`, alt: "The whole room: Grohe shower and WC by the window, double vanity on the striped wall" },
  door: { src: `${IMG}/bathroom-from-the-door-double-vanity-window.jpg`, alt: "The bathroom from the door: double vanity, striped wall and wide window" },
  lights: { src: `${IMG}/double-vanity-wall-lights-towel-rail.jpg`, alt: "Double vanity with two mirrors, wall lights and a chrome towel rail by the door" },
  doorway: { src: `${IMG}/shower-enclosure-from-the-doorway.jpg`, alt: "The shower enclosure and lit niche seen from the doorway" },
  headClose: { src: `${IMG}/grohe-rain-shower-head-and-control-close-up.jpg`, alt: "Close-up of the Grohe rain shower head, shower control and lit niche" },
  plateClose: { src: `${IMG}/grohe-flush-plate-and-wall-hung-wc-close-up.jpg`, alt: "Close-up of the Grohe flush plate above the Grohe wall-hung WC" },
  tapsClose: { src: `${IMG}/grohe-basin-mixer-taps-close-up.jpg`, alt: "Close-up of the chrome Grohe basin mixers on the double basin" },
};

const keyFacts = [
  ["1936", "Friedrich Grohe starts out in Hemer, Germany"],
  ["Since 2014", "Part of Japan's LIXIL group"],
  ["In the wall", "Where most of a Grohe fitting lives"],
  ["3 zones", "Shower, WC and basins all Grohe in our room"],
  ["Free", "Site visit and fixed quote"],
];

const range = [
  { name: "Taps", what: "Basin, bath, bidet and kitchen mixers, from everyday ranges to designer lines such as Essence and Atrio.", tag: "In our project" },
  { name: "Showers and thermostats", what: "Grohtherm thermostats, Rainshower heads, hand showers and complete shower systems.", tag: "In our project" },
  { name: "Concealed parts", what: "Bodies for built-in valves, plus Rapid SL frames and cisterns for wall-hung WCs and basins.", tag: "In our project" },
  { name: "WCs and flush plates", what: "Wall-hung and floor-standing ceramics, rimless pans, and flush plates in several finishes.", tag: "In our project" },
  { name: "Smart and water", what: "Sensia shower-toilets, GROHE Blue filtered water, GROHE Red boiling water and Sense leak detectors.", tag: "" },
  { name: "Not made by Grohe", what: "Tiles, baths, vanity units, shower enclosures, mirrors and lighting. These come from other makers.", tag: "We source them" },
];

const installRows = [
  {
    id: "shower",
    eyebrow: "Concealed shower",
    title: "Most of a Grohe shower is hidden in the wall",
    text: "What you see is a rain head, a hand shower and a neat control. Behind the tiles sit the valve body and the pipework, and they have to be right first time. We set the body to the finished depth of the tiles, pressure-test it while the wall is open, and only then board, tank and tile.",
    checks: ["Valve body set to the tile depth", "Pressure-tested before boarding", "Rain head centred in the enclosure", "Shower area tanked floor to ceiling"],
    image: photo.headClose,
  },
  {
    id: "wc",
    eyebrow: "Wall-hung WC",
    title: "A Grohe frame and cistern, boxed into a tiled half wall",
    text: "The Grohe WC hangs from a concealed frame with the cistern inside it. We fixed the frame to the floor and the wall, built a half-height wall around it, and tiled it in the same marble-effect tile as the shower. That gives a ledge along the top, and the flush plate lands square in the tiles.",
    checks: ["Frame fixed to floor and wall", "Pan height agreed before boarding", "Flush plate set square to the tiles", "Cistern serviceable through the plate"],
    image: photo.plateClose,
  },
  {
    id: "enclosure",
    eyebrow: "Shower corner",
    title: "A lit niche and a low tray, planned at first fix",
    text: "The shower sits in the corner by the window, behind a glass enclosure on a low tray. The niche runs across the back wall with a warm LED strip, so its supply was run before the wall was boarded. Large marble-effect tiles cover both walls, set out so the veining flows around the corner.",
    checks: ["Tray level, with a fall to the waste", "LED supply run at first fix", "Niche lined to whole tiles", "Enclosure sealed to finished tiles"],
    image: photo.window,
  },
  {
    id: "basins",
    eyebrow: "Basin mixers",
    title: "Two Grohe mixers, one long basin top",
    text: "Opposite the shower, two Grohe basin mixers sit on an integrated double basin, on a dark timber vanity in front of a striped feature wall. We brought the supplies and wastes out to suit the unit, then fitted the mixers in line with the bowls and the mirrors above.",
    checks: ["Supplies and wastes set to the unit", "Mixers in line with each bowl", "Vanity fixed level to the wall", "Mirrors and lights centred on the basins"],
    image: photo.tapsClose,
  },
];

const process = [
  ["Free site visit", "We look at the room and the pipework, test the water pressure, and talk through the Grohe parts you want."],
  ["Parts list", "We check which concealed bodies, frames and cisterns go with your chosen taps, shower and WC."],
  ["Fixed quote", "A written scope of works and a fixed price, with anything that could change it spelled out."],
  ["First fix", "Strip-out, pipework, valve bodies, WC frame, electrics and tanking, all tested with the walls still open."],
  ["Finish", "Tiling, fitting the Grohe trim, WC, plate and mixers, sealing, and a last check of every outlet with you."],
];

export const groheFaqs: [string, string][] = [
  [
    "Are you an official Grohe installer?",
    "No. We are an independent London bathroom contractor, not appointed by Grohe. We install Grohe taps, showers, thermostats, WC frames, flush plates and WCs as part of complete renovations.",
  ],
  [
    "Is Grohe the same company as hansgrohe?",
    "No. Friedrich Grohe was the son of Hans Grohe, who founded hansgrohe, but in 1936 he started his own business in Hemer. Today they are separate companies: Grohe is part of the LIXIL group, and hansgrohe is a different firm.",
  ],
  [
    "Can you fit a concealed Grohe thermostatic shower?",
    "Yes. The valve body goes in at first fix, set to the depth of your finished tiles, and is pressure-tested before the wall is closed. The trim, the head and the hand shower go on after tiling.",
  ],
  [
    "Does Grohe make baths, vanity units or tiles?",
    "No. Grohe makes taps, showers, concealed parts, WCs and flush plates, but not baths, furniture, enclosures or tiles. We source those from other makers to suit the Grohe fittings.",
  ],
  [
    "Can you install a Grohe wall-hung WC with a concealed cistern?",
    "Yes. We fix the Grohe frame to the floor and the wall, box it in, and set the flush plate so the cistern can still be serviced from the front.",
  ],
  [
    "Will a Grohe rain shower work with my water pressure?",
    "Large rain heads need good pressure and flow. We measure both at the site visit and tell you before you buy whether your system will cope, or whether a pump or a different hot water setup is needed.",
  ],
  [
    "Can I buy the Grohe products myself?",
    "Yes. Buy from any Grohe stockist and send us the product codes early. Concealed bodies and frames must match the visible parts, and they go into the wall long before the taps arrive.",
  ],
  [
    "How much does a Grohe bathroom cost to install in London?",
    "Our labour and materials for a complete London bathroom are usually £6,000 to £20,000+, depending on size, layout and how much pipework moves. The Grohe products are on top.",
  ],
  [
    "Which areas do you cover?",
    "Across London, especially west, south-west and north London, plus central London, St Albans and Harpenden.",
  ],
];

const gallery = [photo.showerWc, photo.basins, photo.thermo, photo.plateEnclosure, photo.door, photo.lights, photo.fromVanity, photo.doorway];

export function GroheInstallArticle() {
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Grohe bathroom installation in London",
    serviceType: "Bathroom renovation and installation",
    description:
      "Installation of Grohe showers, thermostats, taps, wall-hung WCs, concealed frames and flush plates as part of a full bathroom renovation in London, by an independent contractor.",
    url: PAGE_URL,
    areaServed: "London",
    image: `https://bathroom-renovations.maycor.co.uk${photo.showerWc.src}`,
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
    mainEntity: groheFaqs.map(([question, answer]) => ({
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
      { "@type": "ListItem", position: 3, name: "Grohe Bathroom Installation", item: PAGE_URL },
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
          <WhatsAppLink className="header-whatsapp" location="grohe-header">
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
            {[photo.basins, photo.showerWc, photo.thermo].map((p) => (
              <div key={p.src} className="bp-hero-cell">
                <Image src={p.src} alt="" fill priority sizes="(max-width: 760px) 100vw, 34vw" />
              </div>
            ))}
          </div>
          <div className="bp-hero-shade" />
          <div className="bp-hero-content">
            <p className="eyebrow">Grohe bathroom installers · London</p>
            <h1>Grohe bathroom installation in London</h1>
            <p className="bp-hero-copy">
              Grohe showers, thermostats, taps and wall-hung WCs, installed in a full renovation. The part
              you see is only half of it, so we get the hidden half right first.
            </p>
            <div className="bp-hero-actions">
              <WhatsAppLink
                className="primary-button"
                location="grohe-hero"
                message="Hi Maycor, I'd like a quote for a bathroom with Grohe fittings"
              >
                Get a free site visit
              </WhatsAppLink>
              <a className="bp-ghost-button" href="#project">
                See our Grohe bathroom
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
              <h2>Who installs Grohe showers and bathrooms in London?</h2>
            </div>
            <div className="bp-prose">
              <p>
                <strong>Maycor Building Contractors</strong>{" "}installs Grohe across London. We are an independent
                renovation firm, and we fit Grohe concealed thermostatic showers, rain heads, basin mixers,
                wall-hung WCs, frames and flush plates. We also build the room around them: pipework,
                tanking, tiling and electrics.
              </p>
              <ul className="bp-ticks">
                <li>Built-in valves and WC frames set right before the tiles go on</li>
                <li>Buy Grohe yourself, or we order it for you</li>
                <li>Recent bathroom with Grohe shower, WC and taps, London</li>
                <li>Free site visit and a fixed, written quote</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 4. The brand */}
        <section className="bp-band bp-media-row" id="brand">
          <div className="bp-media">
            <Image src={photo.wcShower.src} alt={photo.wcShower.alt} fill sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
          <div className="bp-media-copy">
            <p className="eyebrow">The brand</p>
            <h2>Grohe: a German tap maker since 1936</h2>
            <p>
              In <strong>1936</strong>, <strong>Friedrich Grohe</strong> took over a small fittings factory in{" "}
              <strong>Hemer</strong>, in western Germany, and turned it towards taps and sanitary fittings. He
              was the son of Hans Grohe, founder of hansgrohe, but he built his own company, and the two
              are still separate today.
            </p>
            <p>
              Grohe grew into one of the biggest names in bathroom fittings and has been part of Japan&apos;s{" "}
              <strong>LIXIL</strong> group since <strong>2014</strong>. It is best known for thermostatic
              showers and taps, and for the concealed parts that sit behind the wall.
            </p>
          </div>
        </section>

        {/* 5. What Grohe makes */}
        <section className="bp-band bp-brands">
          <div className="bp-wrap">
            <div className="bp-heading">
              <p className="eyebrow">The Grohe range</p>
              <h2>What Grohe supplies, and what comes from elsewhere</h2>
              <p>Everything that carries water. The marked cards are in our Grohe bathroom.</p>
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
            <h2>The hidden half of a Grohe bathroom</h2>
            <p>Four parts of this room, and what went into the walls before anything was tiled.</p>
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
              <p className="eyebrow">Our Grohe project</p>
              <h2>Marble-effect shower room with a double vanity, London</h2>
              <p>
                A large bathroom in a family house where we renovated four bathrooms. Every fitting that
                carries water is Grohe: a rain shower with a thermostatic control and hand shower, a
                wall-hung WC on a concealed frame with its flush plate, and two basin mixers. The shower
                corner is lined in marble-effect tiles with a lit niche, and the vanity stands against a
                striped feature wall.
              </p>
            </div>
            <dl className="bp-project-facts">
              <div><dt>Location</dt><dd>London, family house</dd></div>
              <div><dt>Room</dt><dd>Large bathroom, full renovation</dd></div>
              <div><dt>Grohe</dt><dd>Rain shower, thermostatic control, hand shower, wall-hung WC, frame and flush plate, basin mixers</dd></div>
              <div><dt>Hidden work</dt><dd>Valve body, WC frame, LED supply, tanking</dd></div>
              <div><dt>Details</dt><dd>Lit niche, half-height WC wall, double vanity, striped wall</dd></div>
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
              <h2>From choosing Grohe to the first shower</h2>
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
              <h2>Buying Grohe without the wrong parts</h2>
            </div>
            <div className="bp-buy-grid">
              <article className="bp-buy-card">
                <h3>Match the hidden parts</h3>
                <p>
                  A Grohe shower trim needs the right concealed body, and a flush plate needs the right
                  frame. Send us your list and we check the pairs before you order.
                </p>
              </article>
              <article className="bp-buy-card">
                <h3>Or leave the order to us</h3>
                <p>
                  Tell us the look you want and we order the Grohe parts and the rest of the room, with
                  each delivery timed to the stage of the job.
                </p>
              </article>
              <article className="bp-buy-card is-dark">
                <h3>What it costs</h3>
                <p>
                  A complete London bathroom usually comes to{" "}
                  <strong>£6,000 to £20,000+</strong> for our work and materials, with the Grohe products on
                  top. Read our{" "}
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
              <h2>Grohe installation: questions we hear</h2>
            </div>
            <div className="bp-faq-list">
              {groheFaqs.map(([q, a], i) => (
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
          <Image src={photo.room.src} alt="" fill sizes="100vw" className="bp-cta-bg" />
          <div className="bp-cta-shade" />
          <div className="bp-cta-content">
            <h2>Planning a bathroom with Grohe?</h2>
            <p>Send us the Grohe parts you like and a few photos of the room, and we&apos;ll come and measure up for free.</p>
            <WhatsAppLink
              className="primary-button"
              location="grohe-cta"
              message="Hi Maycor, I'd like a quote for a bathroom with Grohe fittings"
            >
              Message us on WhatsApp
            </WhatsAppLink>
            <p className="bp-cta-links">
              <a href="/london">Bathroom renovations in London</a> ·{" "}
              <a href="/villeroy-boch-bathroom-installation-london">Villeroy &amp; Boch installation</a> ·{" "}
              <a href="/duravit-bathroom-installation-london">Duravit installation</a> ·{" "}
              <a href="/porcelanosa-bathroom-installation-london">Porcelanosa installation</a>
            </p>
          </div>
        </section>

        <p className="bp-disclaimer">
          GROHE, Grohtherm, Rainshower, Rapid SL, Essence, Atrio, Sensia, GROHE Blue, GROHE Red, GROHE Sense,
          LIXIL and hansgrohe are trademarks of their owners. Maycor is an independent contractor and is not
          affiliated with or endorsed by Grohe.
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

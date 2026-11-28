import Image from "next/image";
import { WhatsAppLink } from "./WhatsAppLink";

const PAGE_URL = "https://bathroom-renovations.maycor.co.uk/porcelanosa-bathroom-installation-london";

// Real Maycor job: Jay Jennings' shower room, Clapham Common SW4. Porcelanosa tiles, vanity
// furniture and much of the first-fix material on this job (confirmed by Victor 2026-11-28).
export const porcelanosaPhotos = [
  {
    src: "/images/porcelanosa/porcelanosa-shower-room-clapham.jpg",
    alt: "Shower room with Porcelanosa large-format tiles, black wall-hung vanity and backlit round mirror, Clapham Common SW4",
  },
  {
    src: "/images/porcelanosa/porcelanosa-tiles-black-vanity-clapham.jpg",
    alt: "Ribbed black wall-hung vanity with white basin against Porcelanosa stone-effect wall tiles, Clapham Common SW4",
  },
  {
    src: "/images/porcelanosa/porcelanosa-tiled-walk-in-shower-clapham.jpg",
    alt: "Walk-in shower tiled in Porcelanosa large-format porcelain with matte black rainfall head and concealed valve, Clapham Common SW4",
  },
  {
    src: "/images/porcelanosa/tiled-shower-niche-led-clapham.jpg",
    alt: "Recessed shower niche with LED strip set into large-format tiling, Clapham Common SW4",
  },
  {
    src: "/images/porcelanosa/shower-enclosure-large-format-tiles-clapham.jpg",
    alt: "Black-framed shower enclosure, low-profile tray and large-format wall tiles, Clapham Common SW4",
  },
  {
    src: "/images/porcelanosa/sash-window-tiled-wall-clapham.jpg",
    alt: "Sash window set into a fully tiled wall with tiles cut around the reveal, Clapham Common SW4",
  },
];

const ranges = [
  {
    title: "Porcelanosa tiles",
    detail:
      "Wall and floor tiles, including large-format porcelain, stone and wood effects. Big tiles need a flat wall, the right adhesive and careful setting-out so the cuts sit where you will not notice them.",
  },
  {
    title: "Noken sanitaryware and brassware",
    detail:
      "WCs, basins, baths and taps from Porcelanosa's own bathroom brand. Concealed valves and wall-hung pans are fixed at first fix, so their positions are agreed before the walls are closed.",
  },
  {
    title: "KRION solid surface",
    detail:
      "Shower trays, basins and worktops in KRION. Trays need a level, fully supported bed and the right fall to the waste; we prepare that before the tray goes in.",
  },
  {
    title: "Gamadecor furniture",
    detail:
      "Vanity units and bathroom storage. Wall-hung units need solid fixings, so we add noggins or a backing board behind the tiles at first fix.",
  },
];

export const porcelanosaFaqs: [string, string][] = [
  [
    "Are you an official Porcelanosa installer?",
    "No. Maycor is an independent bathroom renovation contractor, not part of or appointed by Porcelanosa Group. We install Porcelanosa, Noken, KRION and Gamadecor products for our clients across London.",
  ],
  [
    "Can I buy the products from the Porcelanosa showroom myself?",
    "Yes. Many clients choose and buy everything at a Porcelanosa showroom, and we install it. Send us the product list early so we can check sizes, quantities and what the room needs behind the finish.",
  ],
  [
    "Can you order the Porcelanosa products for me?",
    "Yes. We can also order through our trade account, so you deal with one company for the products and the installation.",
  ],
  [
    "Do you do the whole bathroom, or only the tiling?",
    "The whole room: strip-out, plumbing, electrics, waterproofing, tiling, fitting the sanitaryware and furniture, decorating and waste removal, run by one team.",
  ],
  [
    "How much does a Porcelanosa bathroom installation cost in London?",
    "It depends on the room size, the layout and the products. As a guide, a full London bathroom renovation is typically £6,000 to £20,000+ for the work. A fixed quote follows a free site visit.",
  ],
  [
    "Which areas do you cover?",
    "Most of London, including Kensington, Chelsea, Fulham, Clapham, Notting Hill, Hampstead, Clerkenwell and Islington, plus St Albans and Harpenden.",
  ],
];

export function PorcelanosaInstallArticle() {
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Porcelanosa bathroom installation in London",
    serviceType: "Bathroom renovation and installation",
    description:
      "Installation of Porcelanosa tiles, Noken sanitaryware and brassware, KRION solid surfaces and Gamadecor furniture as part of a full bathroom renovation in London, by an independent contractor.",
    url: PAGE_URL,
    areaServed: "London",
    image: `https://bathroom-renovations.maycor.co.uk${porcelanosaPhotos[0].src}`,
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
          <a href="#project">Project</a>
          <a href="#products">Products</a>
          <a href="#faq">FAQ</a>
          <a href="/london">Bathrooms</a>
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

      <main id="top" className="article-page">
        <article className="article-body">
          <p className="eyebrow">Porcelanosa bathroom installers, London</p>
          <h1>Porcelanosa bathroom installation in London</h1>
          <p className="article-lede">
            Maycor installs <strong>Porcelanosa</strong> bathrooms across London: tiles,{" "}
            <strong>Noken</strong> sanitaryware and brassware, <strong>KRION</strong> shower trays and
            basins, and <strong>Gamadecor</strong> furniture. You can buy the products at a Porcelanosa
            showroom, or we order them through our trade account. One team does the whole room.
          </p>

          <h2 id="project">A recent Porcelanosa shower room: Clapham Common, SW4</h2>
          <p>
            A full shower room renovation with Porcelanosa large-format tiles floor to ceiling,
            Porcelanosa vanity furniture, and much of the material behind the tiles from Porcelanosa
            too. Matte black fittings, a recessed niche with LED light and a backlit round mirror
            finish the room.
          </p>
          <div className="brand-photo-grid">
            {porcelanosaPhotos.map((photo, index) => (
              <Image
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                width={1200}
                height={1600}
                sizes="(max-width: 640px) 50vw, 270px"
                className="brand-photo"
                priority={index < 2}
              />
            ))}
          </div>

          <h2 id="products">What we install</h2>
          <div className="cost-drivers-grid">
            {ranges.map((range) => (
              <div key={range.title} className="cost-driver-card">
                <h3>{range.title}</h3>
                <p>{range.detail}</p>
              </div>
            ))}
          </div>

          <h2>Why premium products need careful installation</h2>
          <p>
            Expensive tiles and fittings only look right on a well-prepared room. We flatten walls
            and floors, waterproof every wet area before tiling, fix backing for wall-hung units,
            and set out the tile layout around the fittings before the first tile goes on.
          </p>

          <h2 id="faq">Frequently asked questions</h2>
          <div className="cost-faq-list">
            {porcelanosaFaqs.map(([question, answer]) => (
              <div key={question} className="cost-faq-item">
                <h3>{question}</h3>
                <p>{answer}</p>
              </div>
            ))}
          </div>
          <p>
            See the full <a href="/bathroom-renovation-cost-guide-london">bathroom renovation cost guide</a>{" "}
            or our <a href="/london">London bathroom renovations</a> page.
          </p>

          <div className="cost-guide-cta">
            <p>Planning a Porcelanosa bathroom? Send us your product list and a few photos of the room.</p>
            <WhatsAppLink
              className="primary-button"
              location="porcelanosa-cta"
              message="Hi Maycor, I'd like a quote to install a Porcelanosa bathroom"
            >
              Message us on WhatsApp
            </WhatsAppLink>
          </div>

          <p className="brand-disclaimer">
            Porcelanosa, Noken, KRION and Gamadecor are trademarks of Porcelanosa Group. Maycor is an
            independent contractor and is not affiliated with or endorsed by Porcelanosa Group.
          </p>
        </article>
      </main>

      <footer className="site-footer">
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

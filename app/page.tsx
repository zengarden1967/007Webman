import type { Metadata } from "next"
import { SITE_NAME, SITE_URL, pageMetadata } from "@/lib/seo"
import { ContactButton, Pic3 } from "@/components/site"

type Sizes = { desktop: [number, number]; ipad: [number, number]; phone: [number, number] }
const cards: [string, string, string, Sizes][] = [
  ["content-writing", "Content Writing", "Clear, persuasive website copy that explains your services and helps customers take the next step.",
    { desktop: [200, 184], ipad: [158, 144], phone: [154, 140] }],
  ["logo-design", "Logo Design", "A recognizable identity for your website, business cards, signs, and social media.",
    { desktop: [224, 184], ipad: [176, 144], phone: [172, 140] }],
  ["seo", "Search Engine Optimization (SEO)", "Help customers find your business when they search online.",
    { desktop: [192, 184], ipad: [152, 144], phone: [148, 140] }],
]

export const metadata: Metadata = pageMetadata(
  "",
  "Graphic Design & Web Development | 007 Webman, Haverhill MA",
  "Graphic design and web development in Haverhill, MA. 25 years of experience. Custom websites, online stores, SEO, promotional videos and web marketing.",
)

const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE_NAME,
  description: "Graphic design and web development, 25 years of experience.",
  url: SITE_URL,
  telephone: "+1-978-930-0367",
  address: { "@type": "PostalAddress", addressLocality: "Bradford", addressRegion: "MA", addressCountry: "US" },
  areaServed: [
    { "@type": "City", name: "Haverhill, MA" },
    { "@type": "City", name: "Bradford, MA" },
    { "@type": "Place", name: "Merrimack Valley" },
  ],
  knowsAbout: [
    "Graphic design",
    "Web development",
    "Business websites",
    "E-commerce websites",
    "Search engine optimization",
    "Web marketing",
    "Promotional videos",
    "Email marketing",
    "Contact forms",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Services",
    itemListElement: [
      "Graphic design",
      "Web development",
      "Business websites",
      "E-commerce websites",
      "Search engine optimization",
      "Web marketing",
      "Promotional videos",
      "Email marketing",
      "Contact forms",
    ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
  },
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd).replace(/</g, "\\u003c") }}
      />
      <section className="glow home">
        <div className="wrap">
          <div className="top-hero">
            <div className="top-text">
              <h1>Still advertising on <b>telephone poles?</b></h1>
              <h2>Your competition is going to hate your new website.</h2>
              <p>Custom websites, compelling content, and memorable logos—created personally by Mark Colby.</p>
              <ul className="ticks">
                <li>Content Writing</li>
                <li>Logo Design</li>
                <li>Search Engine Optimization (SEO)</li>
              </ul>
              <ContactButton>Request a Quote</ContactButton>
            </div>
            <Pic3
              src="/images/home/telephone-pole"
              desktop={[1200, 1062]}
              ipad={[900, 900]}
              phone={[800, 615]}
              alt="Gutter cleaning sign nailed to a telephone pole on a back road by a river"
              className="lit"
              eager
            />
          </div>

          <ul className="strip">
            <li>25+ years of experience</li>
            <li>Constant Contact background</li>
            <li>Work directly with Mark</li>
          </ul>

          <h2 className="ways">More ways to build <b>your business.</b></h2>
          <div className="cards">
            {cards.map(([icon, t, d, size]) => (
              <div key={t}>
                <Pic3 src={`/images/home/icon-${icon}`} {...size} alt="" />
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

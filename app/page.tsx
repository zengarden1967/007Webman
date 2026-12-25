import type { Metadata } from "next"
import { icons } from "@/components/icons"
import { SITE_NAME, SITE_URL, pageMetadata } from "@/lib/seo"
import { ContactButton, Pic } from "@/components/site"
import { PoleVideo } from "@/components/video"

const offers = [
  "E-commerce websites with shopping carts and credit card processing",
  "Search engine optimization (SEO)",
  "Web marketing",
  "Promotional videos",
  "Email sign-up boxes",
  "Pop-ups that grow your mailing list",
  "Google site listings",
  "Site maps for search engines",
  "Alt tags on every image",
  "Custom favicon (browser tab icon)",
]
const services = [
  ["cart", "Online stores", "Shopping carts and credit card processing, so customers can buy right on your site."],
  ["search", "Search engine optimization", "So people can find you when they search for what you do."],
  ["popup", "Pop-up boxes", "Catch visitors before they leave and add them to your mailing list."],
  ["form", "Professional web forms", "An easy way for your visitors to contact you, day or night."],
  ["video", "Promotional videos", "Show people what you do in seconds."],
  ["mail", "Email marketing", "Sign-up boxes and email campaigns that bring customers back."],
]
const reasons = [
  ["25+ years of experience", "Designing and building websites since the early days of the web."],
  ["Constant Contact background", "I designed HTML email campaigns there, so I know what gets people to click."],
  ["You work with me directly", "I design it, I build it, and I answer your emails."],
]
const steps = [
  ["1. Contact me", "Tell me what your business does and who you want to reach."],
  ["2. See your design", "I show you the pages first. We change what you want changed."],
  ["3. Go live", "I build it, test it on phones and computers, and launch it."],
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
      <section className="glow">
        <div className="wrap hero">
          <h1>Still advertising on <b>telephone poles?</b></h1>
          <picture>
            <source media="(max-width: 600px)" srcSet="/images/gutter-cleaning-telephone-pole-phone.webp" />
            <img
              src="/images/gutter-cleaning-telephone-pole-ipad.webp"
              width={1640}
              height={1230}
              alt="Gutter cleaning sign nailed to a telephone pole on a back road by a river"
              className="lit"
            />
          </picture>
          <h2>Your competition is going to hate your new website.</h2>
          <p>I build custom websites that get your business seen, with 25 years in graphic design and web development.</p>
          <ContactButton className="btn btn-two">
            <span className="btn-main">Contact me</span>
            <span className="btn-sub">Get off the pole.</span>
          </ContactButton>
        </div>
      </section>

      <section className="wrap pole" id="video">
        <h2>A website beats <b>a sign on a pole.</b></h2>
        <p>Watch my video and see why.</p>
        <PoleVideo />
        <ContactButton>Contact Me</ContactButton>
      </section>

      <section className="glow">
        <div className="wrap desk">
          <Pic name="hero-picture" w={878} h={584} alt="007 Webman at work" className="lit" />
          <div className="offers">
            <h3>What I build into your website</h3>
            <ul className="checks">{offers.map((o) => <li key={o}>{o}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="wrap three orange">
        {reasons.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}
      </section>

      <section className="light">
        <div className="wrap">
          <h2>Most websites look forgettable. <b>Yours won’t.</b></h2>
          <div className="compare">
            <div>
              <h3>Before</h3>
              <Pic name="before-example" w={640} h={818} alt="Example of an outdated website" className="tablet" />
              <ul className="no"><li>Outdated design</li><li>Hard to navigate</li><li>No clear way to get in touch</li></ul>
            </div>
            <div>
              <h3><b>After</b></h3>
              <Pic name="after-example" w={1024} h={783} alt="A modern construction company website" className="shot" />
              <ul className="yes"><li>Modern, professional look</li><li>Easy to navigate</li><li>Clear message up front</li><li>Easy to call or text</li></ul>
            </div>
          </div>
          <h2 className="more">A great look is only the start. <b>Here’s what else I do.</b></h2>
          <div className="services">
            {services.map(([icon, t, d]) => (
              <div key={t}>
                <svg viewBox="0 0 120 90" fill="none" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[icon]}</svg>
                <div><h3>{t}</h3><p>{d}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap steps">
        <h2>Three steps to a new website</h2>
        <div className="three">{steps.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
      </section>
    </>
  )
}

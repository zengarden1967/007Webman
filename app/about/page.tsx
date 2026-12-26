import type { Metadata } from "next"
import { ContactButton, Pic3 } from "@/components/site"
import { AboutVideo } from "@/components/about-video"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata(
  "/about",
  "About 007 Webman | Graphic Design & Web Development",
  "007 Webman provides graphic design and web development in Haverhill, MA, with 25 years of experience. You work directly with the designer.",
)

export default function About() {
  return (
    <>
      <section className="wrap about">
        <Pic3
          src="/images/about/mark-colby"
          desktop={[930, 1240]}
          ipad={[690, 920]}
          phone={[750, 1000]}
          alt="Mark Colby at his desk in a black t-shirt, with the 007 Webman website on his monitor"
          className="lit"
          eager
        />
        <div>
          <h1>Mark Colby</h1>
          <h3>Web developer and designer</h3>
          <p>I’ve been designing and building websites for 25+ years. I started by hand-coding sites in Dreamweaver, long before anyone looked at a website on a phone.</p>
          <p>I later worked as an email marketing HTML designer at Constant Contact in Peabody, Massachusetts, turning design into results businesses could measure.</p>
          <p>Today I build fast, modern websites that work on every screen. I check every detail, from the layout to the spelling, before a site goes live.</p>
          <ContactButton />
        </div>
      </section>

      <section className="glow">
        <div className="wrap quality">
          <h2>Does Your Website Reflect the <b>Quality of Your Work?</b></h2>
          <p className="sub">A few thoughts on first impressions, better design, and earning your customers’ confidence.</p>
          <AboutVideo />
          <div className="impress">
            <div>
              <h3>Your business deserves a great first impression.</h3>
              <p>I help businesses look professional online with custom websites, logo design, content writing, and SEO.</p>
              <p className="tag">Work directly with Mark, from the first idea to launch.</p>
            </div>
            <ContactButton>Request a Quote</ContactButton>
          </div>
        </div>
      </section>
    </>
  )
}

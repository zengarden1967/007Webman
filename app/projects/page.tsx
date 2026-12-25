import type { Metadata } from "next"
import { Project } from "@/components/project"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata(
  "/projects",
  "Current Projects | 007 Webman, Haverhill MA",
  "Current website projects designed and built by 007 Webman, including an online store and custom resume websites.",
)

const sticky = [
  { file: "project-sticky-home", label: "Home" },
  { file: "project-sticky-shop", label: "Shop" },
  { file: "project-sticky-cockpits", label: "3D Cockpits" },
  { file: "project-sticky-remote", label: "Remote Wraps" },
  { file: "project-sticky-about", label: "About" },
  { file: "project-sticky-videos", label: "Videos" },
]
const dave = [
  { file: "project-dave-home", label: "Home" },
  { file: "project-dave-bio", label: "Bio" },
  { file: "project-dave-resume", label: "Resume" },
  { file: "project-dave-contact", label: "Contact" },
]

export default function Projects() {
  return (
    <>
      <section className="glow">
        <div className="wrap">
          <div className="pagetop">
            <h1>Current Projects</h1>
            <p>See what I’m building right now.</p>
          </div>
          <Project name="Sticky Scale RC" domain="stickyscalerc.com" shots={sticky} cta="I want a website like this">
            <h2>Sticky Scale RC</h2>
            <p className="tag">Launching early spring 2027</p>
            <p>An online store for KINGCAT vinyl wraps, made for large-scale RC trucks. I designed the brand, the products and the website.</p>
            <ul className="checks">
              <li>Online store with shopping cart</li>
              <li>Logo and product artwork</li>
              <li>Separate phone and computer layouts</li>
              <li>Search engine setup and site map</li>
              <li>Videos page and contact form</li>
            </ul>
          </Project>
        </div>
      </section>

      <section className="career">
        <div className="wrap">
          <div className="ask">
            <h2>Having a hard time landing the right job?</h2>
            <p>You’re up against a crowd of applicants, and most of them send the same kind of resume. I design custom career websites that set you apart, for tennis and golf pros, athletic directors, tech professionals and more.</p>
          </div>
          <Project name="Dave Colby" domain="davecolby.com" shots={dave} cta="Get my career website">
            <h2>Career Website</h2>
            <p className="tag">Dave Colby, Director of Racquets</p>
            <p>My client is going after a top-level director position. A paper resume wasn’t enough, so I built him a website that shows employers who he is before the first interview.</p>
            <p><strong>You’re facing the same competition. You need one too.</strong></p>
          </Project>
        </div>
      </section>
    </>
  )
}

import type { Metadata } from "next"
import { ContactButton, Pic } from "@/components/site"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata(
  "/about",
  "About 007 Webman | Graphic Design & Web Development",
  "007 Webman provides graphic design and web development in Haverhill, MA, with 25 years of experience. You work directly with the designer.",
)

export default function About() {
  return (
    <section className="wrap about">
      <Pic name="mark-colby-desk" w={1086} h={1448} alt="Mark Colby at his desk in a black t-shirt, with the 007 Webman website on his monitor" className="lit" />
      <div>
        <h1>Mark Colby</h1>
        <h3>Web developer and designer</h3>
        <p>I’ve been designing and building websites for 25+ years. I started by hand-coding sites in Dreamweaver, long before anyone looked at a website on a phone.</p>
        <p>I later worked as an email marketing HTML designer at Constant Contact in Peabody, Massachusetts, turning design into results businesses could measure.</p>
        <p>Today I build fast, modern websites that work on every screen. I check every detail, from the layout to the spelling, before a site goes live.</p>
        <ContactButton />
      </div>
    </section>
  )
}

import { ContactButton, Pic } from "@/components/site"

const reasons = [
  ["20+ years of experience", "Designing and building websites since the early days of the web."],
  ["Constant Contact background", "I designed HTML email campaigns there, so I know what gets people to click."],
  ["You work with me directly", "I design it, I build it, and I answer your emails."],
]
const steps = [
  ["1. Contact me", "Tell me what your business does and who you want to reach."],
  ["2. See your design", "I show you the pages first. We change what you want changed."],
  ["3. Go live", "I build it, test it on phones and computers, and launch it."],
]

export default function Home() {
  return (
    <>
      <section className="glow">
        <div className="wrap hero">
          <h1 className="frame">
            <Pic name="hero-headline" w={940} h={448} alt="Professional websites that convert visitors into clients." />
            <span>Your outdated website is costing you clients.</span>
          </h1>
          <Pic name="hero-picture" w={878} h={584} alt="007 Webman at work" className="lit" />
          <div className="intro">
            <p>I design and build custom websites for small businesses, from the first sketch to the day you go live.</p>
            <ContactButton>Let’s fix that today. Contact me.</ContactButton>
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
        </div>
      </section>

      <section className="wrap steps">
        <h2>Three steps to a new website</h2>
        <div className="three">{steps.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
      </section>
    </>
  )
}

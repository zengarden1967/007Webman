"use client"
import { useRef, useState, type ReactNode } from "react"
import { ContactButton, Pic } from "@/components/site"

type Shot = { file: string; label: string }

export function Project({ name, domain, shots, cta, children }: { name: string; domain: string; shots: Shot[]; cta: string; children: ReactNode }) {
  const viewer = useRef<HTMLDialogElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [at, setAt] = useState(0)

  const go = (i: number, behavior: ScrollBehavior = "smooth") => {
    const n = (i + shots.length) % shots.length
    track.current?.scrollTo({ left: n * track.current.clientWidth, behavior })
  }
  const open = (i: number) => {
    viewer.current?.showModal()
    setAt(i)
    go(i, "instant")
  }

  const photo = (s: Shot, i: number) => (
    <button type="button" className="shotbtn" key={s.file} onClick={() => open(i)} aria-label={`See the ${name} ${s.label} page`}>
      <span className="browser"><i /><i /><i />{i === 0 && <em>{domain}</em>}</span>
      <img src={`/images/${s.file}.webp`} alt={`${name} website, ${s.label} page`} loading={i ? "lazy" : undefined} />
      <strong>{s.label}</strong>
    </button>
  )

  return (
    <div className="project">
      <div className="shots">
        {photo(shots[0], 0)}
        <div className="thumbs">{shots.slice(1, 4).map((s, i) => photo(s, i + 1))}</div>
      </div>
      <div className="info">
        {children}
        <button type="button" className="btn" onClick={() => open(0)}>Look through the website</button>
        <a className="live" href={`https://${domain}`} target="_blank" rel="noopener">Open the live site in a new tab ↗</a>
      </div>

      <dialog ref={viewer} className="viewer" aria-label={`${name} website photos`}>
        <button type="button" className="close" aria-label="Close photos" onClick={() => viewer.current?.close()}>✕</button>
        <h3>{shots[at].label}</h3>
        <div className="track" ref={track} tabIndex={0} onScroll={(e) => setAt(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
          {shots.map((s) => <Pic key={s.file} name={s.file} w={1010} h={1185} alt={`${name} website, ${s.label} page`} />)}
        </div>
        <div className="arrows">
          <button type="button" aria-label="Previous photo" onClick={() => go(at - 1)}>‹</button>
          <span>{at + 1} of {shots.length}</span>
          <button type="button" aria-label="Next photo" onClick={() => go(at + 1)}>›</button>
        </div>
        <div onClickCapture={() => viewer.current?.close()}><ContactButton>{cta}</ContactButton></div>
      </dialog>
    </div>
  )
}

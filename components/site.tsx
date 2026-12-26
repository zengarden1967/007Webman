"use client"
import { useState, type FormEvent, type ReactNode } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"

export function Pic({ name, w, h, alt, className }: { name: string; w: number; h: number; alt: string; className?: string }) {
  return (
    <picture>
      <source media="(max-width: 600px)" srcSet={`/images/${name}-phone.webp`} />
      <img src={`/images/${name}.webp`} width={w} height={h} alt={alt} className={className} />
    </picture>
  )
}

type Size = [number, number]
export function Pic3({ src, desktop, ipad, phone, alt, className, eager }: {
  src: string; desktop: Size; ipad: Size; phone: Size; alt: string; className?: string; eager?: boolean
}) {
  return (
    <picture>
      <source media="(max-width: 767px)" srcSet={`${src}-phone.webp`} width={phone[0]} height={phone[1]} />
      <source media="(max-width: 1099px)" srcSet={`${src}-ipad.webp`} width={ipad[0]} height={ipad[1]} />
      <img
        src={`${src}-desktop.webp`}
        width={desktop[0]}
        height={desktop[1]}
        alt={alt}
        className={className}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
      />
    </picture>
  )
}

function VideoPopup({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <dialog
      id="video-pop"
      aria-label="Watch My Video"
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && dialog("video-pop").close()}
    >
      <button type="button" className="close" aria-label="Close video" onClick={() => dialog("video-pop").close()}>✕</button>
      <div className="pop-frame">
        {open && (
          <iframe
            src="https://www.youtube-nocookie.com/embed/LBVvROBDRuU?autoplay=1&playsinline=1&rel=0"
            title="Watch My Video, 007 Webman"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        )}
      </div>
    </dialog>
  )
}

export function Logo() {
  return (
    <picture>
      <source media="(max-width: 600px)" srcSet="/images/007-webman-logo-phone.webp" />
      <img src="/images/007-webman-logo-desktop.webp" width={1200} height={403} alt="007 Webman Web Development" />
    </picture>
  )
}

const dialog = (id = "contact-form") => document.getElementById(id) as HTMLDialogElement
export function ContactButton({ children = "Contact me", className = "btn" }: { children?: ReactNode; className?: string }) {
  const open = () => {
    dialog("menu").close()
    dialog().showModal()
  }
  return <button type="button" className={className} onClick={open}>{children}</button>
}

export function Header() {
  const path = usePathname()
  const [video, setVideo] = useState(false)
  const openVideo = () => {
    dialog("menu").close()
    setVideo(true)
    dialog("video-pop").showModal()
  }
  const links = (
    <>
      <Link href="/" className={path === "/" ? "on" : ""} onClick={() => dialog("menu").close()}>Home</Link>
      <Link href="/about" className={path === "/about" ? "on" : ""} onClick={() => dialog("menu").close()}>About</Link>
      <Link href="/projects" className={path === "/projects" ? "on" : ""} onClick={() => dialog("menu").close()}>Current Projects</Link>
      <button type="button" onClick={openVideo}><span className="play" aria-hidden="true">▶&#xFE0E;</span>Watch My Video</button>
      <ContactButton className="">Contact</ContactButton>
    </>
  )
  return (
    <header className="wrap top">
      <button type="button" className="burger" aria-label="Open menu" onClick={() => dialog("menu").showModal()}><i /><i /><i /></button>
      <Link href="/" className="logo"><Logo /></Link>
      <nav className="bar">{links}</nav>
      <dialog id="menu" aria-label="Menu">
        <button type="button" className="close" aria-label="Close menu" onClick={() => dialog("menu").close()}>✕</button>
        <nav>{links}</nav>
      </dialog>
      <VideoPopup open={video} onClose={() => setVideo(false)} />
    </header>
  )
}

export function Footer() {
  return (
    <>
      <section className="glow cta">
        <div className="box">
          <Logo />
          <h2>Let’s get online.</h2>
          <p>Tell me about your business and what you need. I’ll write back personally.</p>
          <ContactButton />
          <p>Rather talk? Call or text <a href="tel:+19789300367">978-930-0367</a></p>
        </div>
      </section>
      <footer>© {new Date().getFullYear()} 007 Webman Web Development, Bradford, Mass.</footer>
      <ContactForm />
    </>
  )
}

// Shrinks phone photos so they are small enough to email
async function shrink(file: File) {
  try {
    const img = await createImageBitmap(file)
    const s = Math.min(1, 1600 / Math.max(img.width, img.height))
    const c = document.createElement("canvas")
    c.width = img.width * s
    c.height = img.height * s
    c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height)
    const blob = await new Promise<Blob | null>((r) => c.toBlob(r, "image/jpeg", 0.8))
    return blob ? new File([blob], file.name.replace(/\.\w+$/, "") + ".jpg", { type: "image/jpeg" }) : file
  } catch {
    return file
  }
}

function ContactForm() {
  const [photos, setPhotos] = useState<File[]>([])
  const [status, setStatus] = useState<"" | "sending" | "sent" | "error">("")

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    setStatus("sending")
    data.delete("photos")
    for (const p of photos) data.append("photos", await shrink(p))
    try {
      const res = await fetch("/api/contact", { method: "POST", body: data })
      if (!res.ok) throw new Error()
      form.reset()
      setPhotos([])
      setStatus("sent")
    } catch {
      setStatus("error")
    }
  }

  return (
    <dialog id="contact-form" aria-labelledby="form-title">
      <button type="button" className="close" aria-label="Close form" onClick={() => dialog().close()}>✕</button>
      <Logo />
      <h2 id="form-title">Tell me about your project</h2>
      <form onSubmit={send}>
        <label>Name<input name="name" autoComplete="name" required /></label>
        <label>Phone number<input name="phone" type="tel" autoComplete="tel" /></label>
        <label>Email<input name="email" type="email" autoComplete="email" required /></label>
        <label>Type of business<input name="business" /></label>
        <label className="wide">Additional notes<textarea name="notes" rows={4} /></label>
        <label className="wide upload">
          Upload photos
          <span>{photos.length ? photos.map((p) => p.name).join(", ") : "Up to 5: your logo, your work, or your current site"}</span>
          <input name="photos" type="file" accept="image/*" multiple onChange={(e) => setPhotos([...(e.target.files ?? [])].slice(0, 5))} />
        </label>
        <input name="website" className="trap" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <button className="btn wide" disabled={status === "sending"}>{status === "sending" ? "Sending..." : "Send"}</button>
        <p className="wide" role="status">
          {status === "sent" && "Thank you! I got your message and will write back soon."}
          {status === "error" && "That didn’t go through. Please try again, or call or text 978-930-0367."}
        </p>
      </form>
    </dialog>
  )
}

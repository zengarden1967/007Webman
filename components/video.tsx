"use client"

import { useState } from "react"

const title = "Still Advertising on Telephone Poles?"

export function PoleVideo() {
  const [playing, setPlaying] = useState(false)

  return (
    <div className="video">
      {playing ? (
        <iframe
          src="https://www.youtube-nocookie.com/embed/LBVvROBDRuU?start=50&end=125&autoplay=1&rel=0&playsinline=1"
          title={title}
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} aria-label={`Play video: ${title}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://i.ytimg.com/vi/LBVvROBDRuU/hqdefault.jpg" alt="" width={480} height={360} loading="lazy" />
          <span aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
          </span>
        </button>
      )}
    </div>
  )
}

"use client"

import { useState } from "react"

export function AboutVideo() {
  const [playing, setPlaying] = useState(false)

  return (
    <div className="av">
      <div className="av-frame">
        {playing ? (
          <iframe
            src="https://www.youtube-nocookie.com/embed/7VqBMdYENic?autoplay=1&playsinline=1&rel=0"
            title="Mark Colby, 007 Webman video"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label="Play video: Does Your Website Reflect the Quality of Your Work?"
          >
            <picture>
              <source media="(max-width: 767px)" srcSet="/images/about/video-thumbnail-phone.webp" width={744} height={384} />
              <source media="(max-width: 1099px)" srcSet="/images/about/video-thumbnail-ipad.webp" width={1100} height={569} />
              <img
                src="/images/about/video-thumbnail-desktop.webp"
                alt="Mark Colby talking about website design in his car"
                width={1280}
                height={663}
                loading="lazy"
              />
            </picture>
          </button>
        )}
      </div>

      <p className="av-cap">
        <strong>Mark Colby</strong> • Designer &amp; founder, 007 Webman
      </p>

      {!playing && (
        <div className="av-watch">
          <button type="button" onClick={() => setPlaying(true)}>
            <span className="play" aria-hidden="true">▶&#xFE0E;</span>Watch the Video
          </button>
        </div>
      )}
    </div>
  )
}

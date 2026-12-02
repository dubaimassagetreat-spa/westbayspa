import React, { useState, useEffect } from 'react'
import { galleryCount } from '../site.js'

const src = (n, thumb) => `/img/gallery/${thumb ? 'thumbs/' : ''}${String(n).padStart(2, '0')}.webp`

export default function Gallery() {
  const [active, setActive] = useState(0)
  useEffect(() => {
    if (!active) return
    const onKey = (e) => {
      if (e.key === 'Escape') setActive(0)
      if (e.key === 'ArrowRight') setActive((a) => (a % galleryCount) + 1)
      if (e.key === 'ArrowLeft') setActive((a) => ((a + galleryCount - 2) % galleryCount) + 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active])

  return (
    <section className="wrap page">
      <h1>Gallery</h1>
      <div className="gallery">
        {Array.from({ length: galleryCount }, (_, i) => i + 1).map((n) => (
          <button key={n} onClick={() => setActive(n)} aria-label={`Open photo ${n}`}>
            <img src={src(n, true)} alt="WestBay SPA Abu Dhabi gallery" loading="lazy" width="480" height="480" />
          </button>
        ))}
      </div>
      {active > 0 && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setActive(0)}>
          <img src={src(active)} alt="WestBay SPA Abu Dhabi gallery" />
          <button aria-label="Close">×</button>
        </div>
      )}
    </section>
  )
}

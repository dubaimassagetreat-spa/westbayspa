import React from 'react'
import { therapistsAll } from '../site.js'

export default function Therapists() {
  return (
    <section className="wrap page">
      <h1>Our Therapists</h1>
      <p className="lead">Come to Experience the Secret of Relaxation</p>
      <div className="people">
        {therapistsAll.map((t) => (
          <figure key={t.img}>
            <img src={`/img/therapists/${t.img}.webp`} alt={`${t.name} - massage therapist at WestBay SPA Abu Dhabi`} loading="lazy" width="700" height="793" />
            <figcaption><strong>{t.name}</strong></figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { SITE, services } from '../site.js'
import NotFound from './NotFound.jsx'
import { PriceRows, PRICE_NOTE } from '../Prices.jsx'

export default function Service() {
  const { slug } = useParams()
  const s = services.find((x) => x.slug === slug)
  if (!s) return <NotFound />
  return (
    <article className="wrap page service">
      <h1>{s.title}</h1>
      <div className="service-prices">
        <PriceRows prices={s.prices} />
        <p className="price-note">{PRICE_NOTE}</p>
      </div>
      <div className="service-body">
        {s.image && <img src={`/img/services/${s.slug}.webp`} alt={`${s.title} at WestBay SPA Abu Dhabi`} width="800" height="800" />}
        <div>
          {s.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
          <p className="cta">
            <a className="btn" href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">Book on WhatsApp</a>
            <a className="btn ghost" href={SITE.tel}>Call {SITE.phone}</a>
          </p>
        </div>
      </div>
      <h2>Our Services</h2>
      <ul className="pills">
        {services.filter((x) => x.slug !== s.slug).map((x) => (
          <li key={x.slug}><Link to={`/services/${x.slug}/`}>{x.title}</Link></li>
        ))}
      </ul>
    </article>
  )
}

import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { SITE, services, therapistsHome } from '../site.js'
import { PriceRows, fromPrice, PRICE_NOTE } from '../Prices.jsx'

// The background video is decorative and heavy, so it is attached only after the page has loaded.
function HeroVideo() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData) return
    let t
    const start = () => { t = setTimeout(() => setShow(true), 2500) }
    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })
    return () => { clearTimeout(t); window.removeEventListener('load', start) }
  }, [])
  if (!show) return null
  return <video autoPlay muted loop playsInline preload="auto" aria-hidden="true" src="/img/hero.mp4" />
}

export default function Home() {
  return (
    <>
      <section className="hero">
        <img className="hero-bg" src="/img/hero-poster-800.webp" srcSet="/img/hero-poster-800.webp 800w, /img/hero-poster.webp 1600w" sizes="100vw" alt="" width="1600" height="792" fetchpriority="high" decoding="async" />
        <HeroVideo />
        <div className="hero-text">
          <p className="eyebrow">Territory of pleasure</p>
          <h1>WestBay SPA <span>Massage Center in Abu Dhabi</span></h1>
          <p className="tagline">Be welcomed. Be pampered. Be yourself</p>
          <p className="cta">
            <a className="btn" href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">Book on WhatsApp</a>
            <a className="btn ghost" href={SITE.tel}>{SITE.phone}</a>
          </p>
        </div>
      </section>

      <section className="wrap intro">
        <p>Looking for the right way to relax, recharge and fix your body? Westbay Spa is recognized as the best massage center in Abu Dhabi, which offers a wide range of premium remedies designed to meet your wellness needs. As a reliable professional massage center in Abu Dhabi, we aim to provide each guest with a world-class spa experience in a quiet environment</p>
        <div>
          <p>In our Abu Dhabi Spa Center, you can choose from a variety of treatments including deep tissue, relaxation, Swedish, hot stone and special European massage in Abu Dhabi. Each treatment is delivered by a highly trained therapist who personalizes each session to target stress, muscle pain and overall well-being. Whether you are looking for a refreshing massage in Abu Dhabi or a luxury spa escape, Westbay Spa is your ideal destination</p>
          <p><a href={SITE.tel}>Book your appointment today</a> and enjoy the luxury of specialist massage treatment at the best rates in the city.</p>
        </div>
      </section>

      <section className="wrap" id="services">
        <h2>Our Services</h2>
        <div className="cards">
          {services.map((s) => (
            <Link className="card" key={s.slug} to={`/services/${s.slug}/`}>
              {s.image ? (
                <img src={`/img/services/${s.slug}.webp`} alt={`${s.title} at WestBay SPA Abu Dhabi`} loading="lazy" width="640" height="640" />
              ) : (
                <div className="card-noimg" aria-hidden="true" />
              )}
              <h3>{s.title}</h3>
              <p className="card-price">from <strong>{fromPrice(s).toLocaleString('en-US')} AED</strong></p>
              <span className="more">Show more</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="band" id="prices">
        <div className="wrap">
          <h2>Price List</h2>
          <div className="price-list">
            {services.map((s) => (
              <div className="price-item" key={s.slug}>
                <h3><Link to={`/services/${s.slug}/`}>{s.title}</Link></h3>
                <PriceRows prices={s.prices} />
              </div>
            ))}
          </div>
          <p className="price-note">{PRICE_NOTE}</p>
          <p className="center"><a className="btn" href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">Book on WhatsApp</a></p>
        </div>
      </section>

      <section className="therapists-sec" id="therapists">
        <div className="wrap">
          <h2>Come to Experience the Secret of Relaxation</h2>
          <div className="people">
            {therapistsHome.map((t) => (
              <figure key={t.img}>
                <img src={`/img/therapists/${t.img}.webp`} alt={`${t.name} - massage therapist at WestBay SPA Abu Dhabi`} loading="lazy" width="700" height="793" />
                <figcaption><strong>{t.name}</strong>{t.text}</figcaption>
              </figure>
            ))}
          </div>
          <p className="center"><Link className="btn ghost" to="/our-therapists/">All therapists</Link></p>
        </div>
      </section>

      <section className="wrap about" id="about">
        <img src="/img/about.webp" alt="WestBay SPA massage center in Abu Dhabi" loading="lazy" width="987" height="1200" />
        <div>
          <h2>About WestBay SPA</h2>
          <p>The Westbay Spa is proudly recognized as the best massage center in Abu Dhabi, offering a calm retreat in the heart of the city. As a reliable professional massage center in Abu Dhabi, we specialize in treatments that restore balance, reduce stress, and promote complete relaxation.</p>
          <p>Our specialist therapists in Abu Dhabi are highly trained to provide customized treatments, from dry body therapies to authentic European massage. Each session suits individual requirements, ensuring that you get the best massage in Abu Dhabi.</p>
          <p>In our modern Abu Dhabi Spa Center, we focus on creating a clean, safe and peaceful environment, where guests can fully relax and rejuvenate. Whether you are looking for stress relief, muscle recovery, or pure luxury pampering, our services are designed to exceed expectations.</p>
          <p>As a major Abu Dhabi Massage Center, we combine traditional techniques with modern wellness practices to provide the ultimate experience. Treat yourself to a refreshing massage at Abu Dhabi’s most trusted destination and enjoy the soothing atmosphere of a world-class spa in Abu Dhabi.</p>
          <p><a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">Book your appointment today</a> and begin your relaxation journey at Westbay Spa.</p>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>Jacuzzi Bath in West Bay SPA Abu Dhabi</h2>
          <div className="trio">
            {[1, 2, 3].map((n) => (
              <img key={n} src={`/img/jacuzzi-${n}.webp`} alt="Jacuzzi bath at WestBay SPA Abu Dhabi" loading="lazy" />
            ))}
          </div>
        </div>
      </section>

      <section className="map">
        <iframe src={SITE.mapEmbed} title="West Bay Spa on the map, Corniche Rd, Al Bateen, Abu Dhabi" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </section>
    </>
  )
}

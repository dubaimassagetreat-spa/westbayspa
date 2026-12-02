import React, { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Layout from './Layout.jsx'
import Home from './pages/Home.jsx'
import Service from './pages/Service.jsx'
import Therapists from './pages/Therapists.jsx'
import Gallery from './pages/Gallery.jsx'
import Policy from './pages/Policy.jsx'
import NotFound from './pages/NotFound.jsx'
import { metaFor } from './site.js'

export default function App() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    document.title = metaFor(pathname).title
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services/:slug/" element={<Service />} />
        <Route path="/our-therapists/" element={<Therapists />} />
        <Route path="/gallery/" element={<Gallery />} />
        <Route path="/privacy-policy/" element={<Policy slug="privacy-policy" />} />
        <Route path="/terms-of-use/" element={<Policy slug="terms-of-use" />} />
        <Route path="/cookie-policy/" element={<Policy slug="cookie-policy" />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  )
}

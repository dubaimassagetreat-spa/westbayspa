import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="wrap page center">
      <h1>Page not found</h1>
      <p><Link className="btn" to="/">Back to home</Link></p>
    </section>
  )
}

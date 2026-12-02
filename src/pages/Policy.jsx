import React from 'react'
import { policies } from '../site.js'

export default function Policy({ slug }) {
  const p = policies[slug]
  const [first, ...rest] = p.blocks
  const body = first?.t === 'h' ? rest : p.blocks
  return (
    <article className="wrap page prose">
      <h1>{p.title}</h1>
      {body.map((b, i) =>
        b.t === 'h' ? <h2 key={i}>{b.text}</h2>
        : b.t === 'ul' ? <ul key={i}>{b.items.map((x, j) => <li key={j}>{x}</li>)}</ul>
        : <p key={i}>{b.text}</p>,
      )}
    </article>
  )
}

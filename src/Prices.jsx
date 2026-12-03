import React from 'react'

const fmt = (n) => n.toLocaleString('en-US')

export const PRICE_NOTE = 'All prices are in UAE dirham and are inclusive of all applicable service charges, local fees and taxes.'

export const fromPrice = (s) => Math.min(...s.prices.map((p) => p.price))

// One line per duration: "60 min  ~~725~~ 650 AED"
export function PriceRows({ prices }) {
  return (
    <ul className="price-rows">
      {prices.map((p, i) => (
        <li key={i}>
          <span className="dur">{p.duration || 'Session'}</span>
          <span className="amt">
            {p.old > p.price && <s aria-label={`was ${fmt(p.old)} AED`}>{fmt(p.old)}</s>}
            <strong>{fmt(p.price)} AED</strong>
          </span>
        </li>
      ))}
    </ul>
  )
}

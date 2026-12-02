# westbayspa.ae

Static React site for WestBay SPA (Abu Dhabi). Replaces the former WordPress site.

- `npm install`, `npm run dev` for local development
- `npm run build` builds to `dist/` and prerenders every route to static HTML

Cloudflare Pages: build command `npm run build`, output directory `dist`.

Content lives in `src/site.js` (contacts, therapists, routes) and `src/data/*.json`
(service and policy texts). Images are in `public/img`. Third-party scripts are limited to the
tags in `public/tags.js` (GTM, Google tag); `public/_headers` allowlists only their hosts.

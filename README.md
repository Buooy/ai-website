# Buooy Website

This repository contains a static multipage rebuild of the Buooy website, structured for Cloudflare Pages.

## Local build

```bash
npm run build
```

The generated site is written to `dist/`.

## Local Pages dev

```bash
npm run dev
```

This builds the site and serves `dist/` through Wrangler using Cloudflare Pages local development.

## Cloudflare Pages

Use the following Pages settings:

- Framework preset: `None`
- Build command: `npm run build`
- Build output directory: `dist`

The project also includes Cloudflare Pages platform files:

- `public/_headers`
- `public/_redirects`

## Project structure

- `src/data/site.mjs`: site copy and page data
- `src/templates/`: shared layout and page rendering
- `src/styles/site.css`: shared styling
- `src/scripts/site.js`: shared client-side behaviour
- `scripts/build.mjs`: zero-dependency static build script
- `public/`: copied directly into the final build

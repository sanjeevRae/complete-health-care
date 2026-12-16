# Atera Spa clone (Next.js)

Local rebuild of https://atera.spa/ — all 12 pages, images, fonts,
layout and scroll animation, rebuilt in Next.js App Router + TypeScript
with Lenis smooth scrolling and GSAP ScrollTrigger.

## Run

```bash
npm install
npm run dev     # http://localhost:3220
# or
npm run build && npm run start
```

## Pages

`/`, `/bathhouse`, `/fitness`, `/treatments-rituals`, `/spa-days`,
`/memberships`, `/atera-cafe`, `/faq`, `/privacy-policy`,
`/cookies-policy`, `/terms-of-use`, `/legal-copyright`

## Notes

- Book now / Gift voucher / membership application links point to the
  original external booking systems, as on the source site.
- The membership contact form validates and shows the same thank-you
  message, but does not send anywhere (the original posts to a
  WordPress Contact Form 7 backend).
- Footer dappled-light canvases are recreated with 2D canvas; the
  original uses a Three.js shader, so the light pattern is close but
  not pixel-identical.
- `reference/` holds the Playwright audit: source HTML, screenshots at
  matched scroll positions (desktop 1440x900, mobile 390x844), and the
  capture/verify scripts used for side-by-side comparison.

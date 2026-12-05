# Alder & Tide

Website for Alder & Tide, a fictional 80-room independent hotel in San Diego's Little Italy (React/Vite). Routes: `/`, `/rooms`, `/meetings`, `/neighborhood`, `/contact`, `/amenities`, `/accessibility`, `/privacy`, `/terms`, `/careers`, `/press`, plus static `/credits.html`. No backend, payments, outbound email, analytics, cookies or storage.

## Run

- `npm ci`
- `npm run dev` — loopback-only dev server
- `npm run build` — production assets in `dist/`; explicitly sets `NODE_ENV=production` to avoid inheriting a development value from the host
- `npm run test:a11y` — axe WCAG 2 A/AA and 2.1 AA automated checks on every route at desktop and mobile sizes (requires the preview server)
- `npm run format:check` — check source formatting
- `npm run preview -- --port 4173` — local production preview
- `npm test` — Playwright browser tests (every route desktop and mobile, booking flow, forms, and a check that fails if words such as sample, demo, illustrative, placeholder, conceptual or preview appear in rendered copy); start preview on port 4173 first. Uses `/usr/bin/google-chrome` by default; override via `CHROME_PATH`.

Live website: https://alder-and-tide-hotel.vercel.app

Vercel: project `alder-and-tide-hotel` in the Dextr team; framework Vite; build `npm run build`; output `dist`. `vercel.json` supplies extensionless SPA rewrites while leaving static assets untouched. Deployment was made directly from the reviewed source; automatic Git-based deployments are not configured. The proposed custom domain is not connected.

## Editing

- `src/config.js`: hotel name, phone, the three contact email addresses (the `.example` addresses are non-deliverable until the owner swaps in real inboxes) and the four room types with base nightly rates.
- `src/lib.js`: phone, directions link, date helpers and the deterministic availability/pricing model (Fri/Sat +12%, Advance Purchase is 15% off, occasional "Only N left" and "Sold out").
- `src/Rooms.jsx`: availability summary bar, search editor, rate plans and the "Online reservations open soon" panel. `src/pages.jsx`: home, amenities, meetings, neighborhood, contact (with FAQ) and the legal pages. `src/style.css`: design system and a CSS color grade applied to every photograph so the images read as one property.

Guardrails: no payments, no real outbound email, no data stored or transmitted. Forms validate in the browser and show a received message with a client-side reference number. The newsletter field is client-side only. The address is given only as "Little Italy, San Diego" with a general directions link, and phone numbers are in the reserved fictional 555-01xx range. Exactly one footer line states the hotel is a fictional concept.

## Imagery

Image sources and licenses are listed only on `public/credits.html`, linked from the footer. Neighborhood photographs are Wikimedia Commons images (CC BY-SA 3.0) credited there; room and lobby photographs are Unsplash/Pexels. Fonts are locally hosted with OFL texts under `public/fonts/`.

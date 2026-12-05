# Alder & Tide

An original responsive React/Vite concept for a fictional 80-room boutique hotel in Little Italy, San Diego. Five routes: `/`, `/rooms`, `/meetings`, `/neighborhood`, `/contact`. No backend, bookings, email delivery, storage, analytics, payments, or runtime credentials.

## Run

- `npm ci`
- `npm run dev` — loopback-only dev server
- `npm run build` — production assets in `dist/`; explicitly sets `NODE_ENV=production` to avoid inheriting a development value from the host
- `npm run test:a11y` — axe WCAG 2 A/AA and 2.1 AA automated checks on all five routes at desktop and mobile sizes (requires the preview server)
- `npm run format:check` — check source formatting
- `npm run preview -- --port 4173` — local production preview
- `npm test` — Playwright browser smoke/interaction tests; start preview on port 4173 first. Uses `/usr/bin/google-chrome` by default; override via `CHROME_PATH`.

Live website: https://alder-and-tide-hotel.vercel.app

Vercel: project `alder-and-tide-hotel` in the Dextr team; framework Vite; build `npm run build`; output `dist`. `vercel.json` supplies extensionless SPA rewrites while leaving static assets untouched. Deployment was made directly from the reviewed source; automatic Git-based deployments are not configured. The proposed custom domain is not connected.

## Editing

`src/config.js` centrally configures the three placeholder email addresses, unconfirmed proposed domain, room descriptions, occupancy, and illustrative nightly rates. Do not change `.example` emails into operating inboxes or add a real hotel address without owner approval. The domain `alderandtidehotel.com` is proposed, not owned or confirmed.

`src/main.jsx` contains routes and accessible demo interactions; `src/style.css` defines the editorial design. Native dialog provides gallery focus containment and Escape handling; mobile navigation has Escape handling and native links. Reduced-motion preferences disable animation and smooth scrolling.

Form fields use native required, type, min/max validation plus date ordering and whitespace checks. Availability is sample-only, filtered by occupancy, never live inventory. Inquiries explicitly ask for fictional contact details and display a local-only confirmation. No localStorage, cookies, service workers, fetch calls, or third-party embeds are used. Data is discarded on navigation or reload. The external guide links open new tabs and are labeled for screen readers.

## Imagery and licensing

See `public/credits.html` for source image identifiers and license links. All stock images are local, responsive JPEG derivatives from Unsplash and Pexels under their respective free-use licenses. They are concept styling references, not real hotel photography; room arrangements shown may differ from proposed beds/layouts. The one meeting-room photo is paired with original layout diagrams, never a second unrelated room. Fonts are locally hosted with OFL texts under `public/fonts/`. No hotel website photos were copied.

Neighborhood facts use official Little Italy Association and San Diego County Parks sources linked in the page. No hotel address, phone number, walking time from a nonexistent property, or claimed beachfront location is fabricated.

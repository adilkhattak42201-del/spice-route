# Spice Route — AI-Powered Restaurant Storefront & WhatsApp Ordering Agent

**Live:** [spice-route-six.vercel.app](https://spice-route-six.vercel.app)

Spice Route is a multi-cuisine restaurant website (Karachi) with a **video-first, 3D-perspective storefront** and an **AI WhatsApp ordering agent**. Customers can browse the menu, add to cart and check out, or simply message the restaurant on WhatsApp — the agent replies, takes the order, saves it and keeps sending updates.

> **WhatsApp agent in one line:** It saves the restaurant time — the customer messages directly on WhatsApp, the AI agent replies, takes the order, and keeps sending order updates.

---

## What is live now

| Area | Live today |
|---|---|
| **Storefront** | Video-first hero reel (auto-playing spread + dish videos) on a layered, 3D-perspective stage; hover-to-play dish videos; category filters and live search; best-seller / discount badges; cart drawer; checkout with server-validated totals and coupons; Cash on Delivery |
| **Order tracking** | Public tracking page (`/track/...`) plus automatic WhatsApp updates when the order status changes |
| **WhatsApp AI agent** | Text messages and **voice-note understanding** (Urdu, English, Roman Urdu); menu Q&A; order taking; order-status lookup; human escalation |
| **Admin panel** | Supabase-Auth-protected dashboard: orders, menu, categories, coupons, riders + manual rider location, settings, WhatsApp status, agent demo |
| **App basics** | Installable PWA (service worker + icons), SEO (sitemap, robots, manifest), privacy / terms / data-deletion pages |

## Next phase — paid, not live yet

| Item | Current status |
|---|---|
| **WhatsApp voice replies (TTS)** | Not live by default (`voice_reply_enabled = false`); requires a paid text-to-speech setup. Incoming voice notes are understood, but replies are text. |
| **AI phone-call agent** | Design only — `docs/phone-call-design.md`; disabled (`phone_call_enabled = false`). Needs paid telephony + speech-to-text + text-to-speech. |
| **Online payments (JazzCash / Easypaisa / card)** | Structure only; not enabled. Checkout is **Cash on Delivery** today. |
| **n8n workflows** | Optional automation; not required for the default setup (`docs/n8n-setup.md`). |

> Voice-note **understanding** is live. Voice **replies** and **phone calls** are paid/future features and are not live.

---

## How the WhatsApp AI agent works (6 steps)

1. **Message in** — the customer sends a text or a voice note to the restaurant's WhatsApp number.
2. **Understand** — Gemini transcribes voice notes (Urdu / English / Roman Urdu) and the same agent brain handles the request as text.
3. **Read the live menu** — the agent pulls categories, items, prices and availability from Supabase and replies with options.
4. **Build and price the order** — `calculateOrder` validates every item, coupon and delivery fee server-side; the AI never invents prices or totals.
5. **Confirm and save** — only after the customer explicitly confirms the summary, `placeOrder` saves the order and the customer receives an order code and tracking link.
6. **Keep updating** — the admin confirms, assigns a rider and updates the status; each change is sent to the customer on WhatsApp and the tracking page stays current. If the agent is unsure or the customer asks for a human, it escalates to staff.

---

## Screenshots

Real screens from the live app. Customer names, phone numbers, addresses, rider details, faces and tracking tokens are blurred in all public screenshots.

### Storefront

| | |
|:--|:--|
| <img src="docs/screenshots/01-hero-video-reel.png" width="420" alt="Spice Route hero with looping dish video on a layered 3D-perspective stage"> | **01 · Hero video reel** — Video-first hero on a layered, 3D-perspective stage: the dish video loops while the headline, CTAs and restaurant stats stay readable. |
| <img src="docs/screenshots/02-menu-grid.png" width="420" alt="Spice Route menu grid with category filters and dish cards"> | **02 · Menu grid** — Category filters, live search, best-seller and discount badges, with ADD and WhatsApp buttons on every dish. |
| <img src="docs/screenshots/03-menu-dishes.png" width="420" alt="Spice Route menu showing more dishes with hover videos and PKR prices"> | **03 · Menu dishes** — Hover-to-play dish videos, PKR pricing and direct WhatsApp ordering for individual items. |
| <img src="docs/screenshots/04-cart-drawer.png" width="420" alt="Spice Route cart drawer with items and checkout button"> | **04 · Cart drawer** — Slide-out cart with quantities, subtotal and a single checkout path. |

### WhatsApp AI agent

| | |
|:--|:--|
| <img src="docs/screenshots/05-whatsapp-voice-note-menu.png" width="420" alt="Customer sends a WhatsApp voice note and the agent replies with the menu"> | **05 · Voice note → menu** — A customer sends a voice note; the agent understands it and replies with the live menu. |
| <img src="docs/screenshots/06-whatsapp-order-summary.png" width="420" alt="WhatsApp agent showing an order summary with free delivery"> | **06 · Order summary** — The agent builds the order from the menu, applies free delivery over Rs 2,000 and asks the customer to confirm. |
| <img src="docs/screenshots/07-whatsapp-order-confirmed.png" width="420" alt="WhatsApp agent confirming the order with an order code and tracking link"> | **07 · Order confirmed** — After explicit confirmation the order is saved; the customer gets an order code and tracking link. |
| <img src="docs/screenshots/08-whatsapp-order-tracking.png" width="420" alt="WhatsApp agent replying with live kitchen status"> | **08 · Live order status** — The customer asks for an update and the agent replies with the current kitchen status and ETA. |
| <img src="docs/screenshots/09-whatsapp-voice-updates.png" width="420" alt="WhatsApp agent sending voice-note based rider and delivery updates"> | **09 · Voice updates** — Voice notes keep working after checkout: the agent sends rider and delivery updates on WhatsApp. |

### Admin panel

| | |
|:--|:--|
| <img src="docs/screenshots/10-admin-dashboard.png" width="420" alt="Spice Route admin dashboard with today's orders, revenue and pending orders"> | **10 · Admin dashboard** — Today's orders, revenue, pending orders, delivered-today count and average order value. |
| <img src="docs/screenshots/11-admin-orders.png" width="420" alt="Spice Route admin orders list with status filters and payment badges"> | **11 · Orders queue** — Status filters, payment badges, order totals and one-click status updates. |
| <img src="docs/screenshots/12-admin-order-detail.png" width="420" alt="Spice Route admin order detail with items, billing and COD status"> | **12 · Order detail** — Items, billing breakdown, COD payment state and a print action. |
| <img src="docs/screenshots/13-admin-rider-assignment.png" width="420" alt="Spice Route admin rider assignment and order status history"> | **13 · Rider assignment** — Assign a rider, save a manual rider location and see the full status history. |
| <img src="docs/screenshots/14-admin-riders.png" width="420" alt="Spice Route admin riders management page"> | **14 · Riders** — Add, edit, disable or remove delivery riders. |

---

## Tech stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS 4 |
| Data, Auth, Storage | Supabase — PostgreSQL, Row Level Security, Auth, Storage |
| AI | Google Gemini API (agent function calling + voice-note transcription) |
| Messaging | Meta WhatsApp Cloud API (webhook with HMAC-SHA256 signature verification) |
| Hosting | Vercel |
| Extras | PWA service worker, Vitest + Playwright tests, optional n8n workflows |

## Project structure

```text
app/            Next.js App Router — storefront, checkout, track, admin, API routes
components/     Storefront + admin UI components
lib/            Agent brain & tools, orders engine, WhatsApp, voice, cart, payments
supabase/       SQL migrations (schema, RLS, WhatsApp, voice, riders, payments)
docs/           Setup guides, phone-call design, redacted screenshots
public/         Dish images/videos, icons, service worker
tests/          Vitest unit tests + Playwright end-to-end tests
```

## Run locally

```bash
npm install
npm run dev
```

Create `.env.local` (git-ignored) with your own values — never commit real values. Environment variable **names** used by the project:

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# Gemini (AI agent + voice-note transcription)
GEMINI_API_KEY=
GEMINI_MODEL=

# Meta WhatsApp Cloud API
WHATSAPP_PHONE_NUMBER_ID=
WHATSAPP_ACCESS_TOKEN=
WHATSAPP_VERIFY_TOKEN=
META_APP_SECRET=
WHATSAPP_GRAPH_VERSION=

# Internal API protection (app/api/agent)
ORDER_API_SECRET=

# Public site URL (tracking links in WhatsApp messages)
NEXT_PUBLIC_SITE_URL=

# JazzCash (not enabled yet)
JAZZCASH_MERCHANT_ID=
JAZZCASH_PASSWORD=
JAZZCASH_INTEGRITY_SALT=

# Easypaisa (not enabled yet)
EASYPAISA_STORE_ID=
EASYPAISA_HASH_KEY=

# Voice reply TTS voices (next phase — female voices only)
TTS_VOICE_NAME_URDU=
TTS_VOICE_NAME_ENGLISH=
TTS_VOICE_NAME_ROMAN=
```

Other scripts: `npm run build`, `npm run lint`, `npm run test:e2e`.

## Documentation

- [WhatsApp Cloud API setup](docs/whatsapp-setup.md)
- [WhatsApp message templates](docs/whatsapp-templates.md)
- [n8n setup (optional)](docs/n8n-setup.md)
- [Desktop install / PWA](docs/desktop-install.md)
- [Launch checklist](docs/launch-checklist.md)
- [Phone-call agent — design only, disabled](docs/phone-call-design.md)

## Privacy & safety

- No API keys, tokens, customer phone numbers, addresses, faces or tracking tokens are included in this repository; screenshots are redacted.
- Payments are Cash on Delivery only; no paid service (TTS, telephony, payment gateway) is enabled without the owner's explicit approval.
- `.env.local` and other env files are git-ignored; real values live only in local env files and the Vercel project settings.

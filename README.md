# Glowstone Mobile App + Admin Panel — Developer Handoff

## Overview

Glowstone is a premium engineered-quartz manufacturer in India. This handoff specifies a mobile app (iOS + Android) for end customers, architects, and dealers — plus a web-based admin panel for internal staff. The brand competes with American Quartz, Arizona Tile, Classic Marble Company (CMC), and Etna Quartz.

The app and admin panel share one backend.

## About the design files

The HTML files in this bundle are **design references** — interactive prototypes and a printable specification document. They are NOT production code.

Your task is to recreate these designs in the chosen target stack:

- **Mobile app:** Recommended — React Native (single codebase for iOS + Android + Windows later). Alternatives: Native Swift + Kotlin.
- **Admin panel:** Recommended — Next.js / React 18 with Tailwind CSS, server-rendered.
- **Backend:** Recommended — Node.js / NestJS or Django REST, PostgreSQL, S3, Redis, WhatsApp Business API.

## Fidelity

**High-fidelity.** Colors, typography, spacing, and copy are final. Recreate the UI pixel-perfectly using the target stack's component library. Animations and interactions are specified per screen.

---

## What's in this folder

| File | Purpose |
|---|---|
| `Glowstone Client Spec.html` | **THE PRIMARY REFERENCE** — 41-page printable specification covering every screen, every admin panel page, feature matrix, technical foundation. Start here. |
| `Glowstone App.html` | Interactive prototype of the mobile app — 3 design directions × phone + desktop, with onboarding flow + 8 main app flows. Click through to feel the UX. |
| `Glowstone 10 Screens.html` | Static side-by-side board of 10 phone mockups (splash → product detail) for visual reference. |
| `app/` | React source for the interactive prototype (jsx files for screens, data, styles). Use as visual reference for component patterns. |
| `assets/imagery/` | Hero photos for kitchen, bath, living room, backsplash, floor, table installations. |
| `assets/collections/` | Slab textures + in-room renders for 8 sample surfaces (Luminous Gold, Marquina Noir, Frost White, Glacier White, Blaze, Perla Venata, Narina Grey, Sage). |
| `colors_and_type.css` | Design tokens — colors, typography scale, spacing, shadows, motion. |
| `fonts/` | Metropolis font (used in some prototypes; can be substituted by Manrope). |

**Open `Glowstone Client Spec.html` in a browser first.** Cmd/Ctrl+P → Save as PDF to share with stakeholders. It is the canonical specification.

---

## App structure — 22 customer screens

### Onboarding (no auth required to browse)
1. **Splash** — brand monogram fades in, gold accent line, auto-advance after 2.2s
2. **Welcome** — full-bleed hero photo + cream card with Login / Register / Continue as guest
3. **Role selection** — 4 cards: Homeowner / Architect / Dealer / Other Company
4. **Register · Homeowner** — name, phone (+91), email, city, project stage chips, T&C
5. **Login** — phone-first with biometric (Face ID / fingerprint) shortcut

### Main app (bottom nav: Home · Catalog · Visualize · Dealers · Profile)
6. **Home dashboard** — greeting, hero carousel, featured collections rail, new arrivals grid, project teaser, WhatsApp FAB
7. **Catalog · Collections** — filter pills, 2-column grid of collection cards
8. **Series list** — breadcrumb, horizontal series cards inside a collection
9. **Product grid** — filter button (with count badge), sort dropdown, 2-column square grid with heart toggle
10. **Product detail** — full-bleed carousel (slab → render → kitchen → vanity → backsplash → bookmatch), thickness selector, finish selector, slab-size selector, 16-field specs table, 3-part About section (Story / Origin / Character), use-case chips, certifications row, related slabs rail, sticky CTAs (Quote / Sample / WhatsApp)
11. **Filter drawer** — bottom sheet with color swatches, finish pills, collection list, thickness slider, use-case chips
12. **Quote / sample request** — slab summary, tab toggle (Sample / Quote), size pills, address textarea, BOM upload (Quote only), submit
13. **Project gallery** — magazine-style grid, filter by type (Hotel / Residence / Commercial / Hospitality)
14. **Project detail** — hero image, architect credit, location, year, story copy, photo gallery, "slabs used" rail
15. **Visualizer** — preset rooms OR upload your own photo; tap surface → apply slab; save to project
16. **Compare slabs** — side-by-side with drag-divider, comparison spec table
17. **Dealer locator** — map with pins + list, distance sort, direct call / WhatsApp from card
18. **Care guide** — accordion sections (Daily / Spills / Heat / Stains / Avoid / Repairs), download PDF
19. **Catalogs library** — 2-column grid of brochure cards, download PDF action
20. **Profile** — avatar, role badge, stat strip, settings rows, sign out
21. **Saved projects** — list of named projects with thumbnails, room count
22. **Architect portal** — verified accounts only — tabs for Tech library / Order history / BD chat. **No pricing shown — quotes are generated per-project by BD team.**

---

## Admin panel structure — 12 web pages

Web-only at `admin.glowstone.app`. Role-based access. 2FA mandatory for Super Admin and Sales.

### Roles
| Role | Modules |
|---|---|
| Super Admin (owner) | All access |
| Catalog Manager | Catalog, PDFs |
| Sales / BD | Leads, Users, Chat, Dealers |
| Content Editor | Projects, Banners, Care guide |
| Dealer Coordinator | Dealers, Orders, Invoices |

### Modules
1. **Dashboard** — 4 KPI cards (sample requests, quote requests, signups, WhatsApp leads), top slabs chart, pending actions panel
2. **Catalog · slab list** — searchable table with thumbnails, status badges, bulk operations, CSV import/export
3. **Add / edit slab** — 6 image slots, 16 spec fields, 3-part Story editor, certifications multi-select, draft autosave, scheduled publish
4. **Leads & requests** — status tabs (New / Routed / Shipped / Delivered), one-click dealer routing, WhatsApp from panel, BOM file preview, lead aging alerts, CSV export
5. **KYC approvals** — document viewer, 3 decision states (Approve / Reject / Request more info), tier assignment on approval (Tier 1 / 2 / 3 — for internal quote-bands only), OCR pre-fill, GST validation
6. **Internal quote pricing** — **NEVER shown to any user**. BD team uses this to build per-project quotes. 3 internal cost bands × all slabs × thicknesses × finishes. Region overrides. Pricing history. Only Super Admin can edit.
7. **Project gallery CMS** — visual CMS for case studies, slab-to-project bidirectional linking, featured / published states, draft autosave
8. **Marketing & content** — home banner manager, push notification composer with audience targeting, PDF library with versioning, multi-language strings editor (EN / Hindi / Gujarati)
9. **Dealer network** — map + list, territory polygons, performance dashboard per dealer, auto-routing rules
10. **Reports & analytics** — revenue, slabs sold (m²), conversion funnel (Visits → Slab views → Sample → Quote → Order), top cities, top slabs, multi-sheet Excel export
11. **Roles & permissions** — invite via email, permission matrix, per-user audit log, 2FA enforcement, session timeouts

---

## CRITICAL business rule: NO PUBLIC PRICING

**Prices are NEVER shown to any user in the customer app** — not homeowners, not architects, not dealers. This is deliberate, matching CMC/Arizona Tile/American Quartz.

- Slab detail page CTAs are always "Request quote" + "Order sample" + WhatsApp
- After a homeowner submits a quote, the **nearest dealer** (or sales team) contacts them with a project-specific number
- Architects, once KYC-verified, get access to the **architect portal** (project folders, CAD/BIM, BD chat) but NO trade-rate pricing displayed
- The admin panel's "Internal quote pricing" module is for BD staff only — used to build the quotes that get sent out manually via WhatsApp/email/call

---

## Design tokens

### Color palette
```css
/* Light theme (default for client deliverable) */
--paper:     #ffffff
--cream:     #faf8f5
--sand:      #f3eee7
--gold:      #b8935a   /* primary accent — buttons, links, eyebrows */
--gold-soft: #d4ad72   /* italic accents, hover states */
--slate:     #6b6358   /* secondary text */
--ink:       #1a1a1a   /* primary text, dark CTAs */
--line:      #e8e4dd   /* hairline dividers */

/* Dark theme (alternative) */
--gs-black:    #0f0f0f
--gs-black-2:  #1a1a1a
--gs-cream:    #f5f0ea
--gs-gold:     #c9a962
```

### Typography
```css
--font-display: 'DM Serif Display', Georgia, serif;       /* hero titles, screen titles, wordmark — 32-80px */
--font-italic:  'Cormorant Garamond', Georgia, serif;     /* italic accents inside titles — 18-40px */
--font-body:    'Manrope', system-ui, sans-serif;         /* all UI body, buttons, labels — 10-22px, weights 300-700 */
```

Some references use **Metropolis** (in `fonts/`) and **Cormorant Garamond** — both Google Fonts. Manrope is the safest substitute if Metropolis license is an issue.

### Spacing
4px base grid. Section padding 24px (mobile), 64px (desktop). Card gutters 12px.

### Radii
Cards 12px · Buttons 8px · Pills 999px · Hairline divider 1px (#e8e4dd) · Soft shadow `0 4px 16px rgba(0,0,0,0.04)`

### Motion
- Carousel: 5s auto-rotate
- Tab transitions: 200ms ease-out
- Drawer open: 280ms ease-out
- Splash: 600ms ease-out logo, 800ms ease-out accent (delay 400ms), auto-advance 2200ms

---

## Languages

English (default) + Hindi (हिन्दी) + Gujarati (ગુજરાતી). Use i18next or react-intl. Language strings live in the admin panel's Marketing → Languages module.

## Notifications

- **Push:** FCM (Android) + APNS (iOS), single API in backend
- **WhatsApp:** WhatsApp Business API — message templates pre-approved (sample shipped, quote ready, KYC approved)
- **Email:** transactional only (account verification, password reset, invoice)
- **In-app:** real-time via WebSocket for admin dashboard new-lead notifications

## Auth

- Primary: Phone OTP via WhatsApp (cheaper than SMS in India)
- Secondary: Email/Password
- Biometric: Apple Face ID / Touch ID, Android BiometricPrompt
- Sessions: JWT, 30-day refresh tokens, rate-limited (5 fails → captcha)
- Architect/Dealer accounts require KYC approval before unlocking architect portal / dealer ops

## Performance targets

- App cold start: < 2 seconds on mid-range Android
- Slab grid: virtualized above 50 items
- Images: progressive JPEG, blur-up placeholders, lazy-decode for off-screen
- Offline: catalog cached for showroom use (no internet)

## Analytics

Mixpanel or Amplitude. Track:
- Sample-request funnel (View → Detail → Sample → Submitted → Shipped → Delivered)
- Quote funnel (View → Detail → Quote → Generated → Won)
- Visualizer engagement
- Search queries
- Filter usage
- Time-to-first-tap on slab detail (carousel/specs/related/CTA)

## Build phases (suggested)

1. **MVP (8-10 weeks):** Splash, auth, login, home, catalog, series, product grid, product detail with carousel, sample request, dealer locator, profile, care guide. EN only. iOS + Android.
2. **+ 6 weeks — Visualizer + Pro portal:** Upload-photo visualizer, side-by-side compare, saved projects, favorites, architect KYC + portal, tech library, project gallery
3. **+ 6 weeks — Dealer ops + content:** Dealer order tracking, in-app chat with BD manager, video/podcast section, Hindi + Gujarati localisation, online slab inventory
4. **+ 8 weeks — AI & web:** AI surface detection in visualizer, AR slab placement (iOS LiDAR), responsive web app, SEO product pages, marketing dashboard

---

## Questions for the developer

Before starting, confirm with the project owner:
- WhatsApp Business API account — registered?
- Apple Developer + Google Play accounts — provisioned?
- Backend hosting preference — AWS Mumbai region for data residency?
- Initial slab catalog data — CSV import from existing system, or manual entry?
- Photography — placeholder renders in `assets/` are stock-style design references; production app needs real Glowstone slab photography

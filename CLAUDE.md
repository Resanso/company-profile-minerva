# Future Tech / MINERVA — Company Profile Site

Codebase knowledge for working in this repo. Last surveyed 2026-10-21 (commit `42df2c4`).

## What this is

A marketing / company-profile website for **Future Tech** (legal entity: PT Teknologi Industri Futuristik, Tangerang, NIB 1000000011214730) and its flagship product **MINERVA — Industrial Intelligence Platform** (digital twin + industrial AI). Audience is B2B/enterprise: industrial decision makers, strategic partners (Ericsson etc.), government/SOE, investors.

The content and page order are driven by **`Final Brief — Future Tech Company Profile Redesign (1).md`** (≈1100 lines, repo root). Read its §13 "Non-negotiables" before changing copy. Key ones:

- MINERVA is the centrepiece of the technology narrative, but Future Tech (company) and MINERVA (product) are kept separate — company sections must not make MINERVA-specific claims.
- Ericsson Hackathon 2025 win and the aluminium/smelting pilot must be clearly visible.
- **Never fabricate quantitative impact.** Distinguish PoC / pilot / implementation / deployment.
- 5G is an enabler, not the company's identity. AI is a capability, not the whole positioning.
- FMCG and Ports & Logistics must appear in industries.
- Ecosystem/partners: Ericsson + other *validated* partners only.

`README.md` is outdated (old "MINERVA" branding, references `public/minerva-logo.png` which doesn't exist). Trust the code and the brief over it.

## Stack

- **Next.js 16.0.7** (App Router, RSC), **React 19.2**, **TypeScript 5** (strict), path alias `@/*` → repo root (no `src/`).
- **Tailwind CSS 4** via `@tailwindcss/postcss`; design tokens live in `app/globals.css` under `@theme inline` (no `tailwind.config`). `tw-animate-css` imported.
- shadcn/ui config in `components.json` (style new-york, neutral, lucide icons). `cn()` in `lib/utils.ts` (clsx + tailwind-merge). `class-variance-authority` for variants.
- **Prisma 6** + PostgreSQL (NeonDB) — only for contact-form submissions. `postinstall` runs `prisma generate`.
- Three.js / R3F / drei / rapier / meshline are installed but only used by the **unused** `components/Lanyard.tsx`.
- `motion` installed (check usage before relying on it).
- Fonts: Inter (body, `--font-inter`) and Orbitron (all headings + `type-*` utilities, `--font-orbitron`), via `next/font/google` in `app/layout.tsx`.
- Both `package-lock.json` and `pnpm-lock.yaml` exist. Scripts: `dev`, `build`, `start`, `lint` (eslint 9 flat config). No test suite.

## Environment

`.env*` is gitignored. Required vars:
- `DATABASE_URL`, `DIRECT_URL` — Postgres (Neon). `prisma.config.ts` loads `dotenv/config`.
- Optional: `NEXT_PUBLIC_SITE_URL` (defaults to `https://minerva-energy.com`), `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`.

`scripts/test-db.ts` checks the DB connection and prints recent submissions (run with a TS runner, e.g. `npx tsx scripts/test-db.ts`).

## Routes (`app/`)

| Route | File | Notes |
|---|---|---|
| `/` | `app/page.tsx` | The whole company profile as one long page (see order below). |
| `/integratex` | `app/integratex/page.tsx` | Project IntegrateX — Use Case 02 (forklift safety, Ericsson Private 5G at GMF AeroAsia). Renders `UseCase2Section` from `data/use-case-2.ts`. Linked from the timeline entry's `href`. |
| `/portofolio` (sic, misspelled — keep URL) | `app/portofolio/page.tsx` | Hackathon 2025 win article, **in Indonesian**, sourced from kumparanTECH. Claimed results are explicitly labelled as unverified. |
| `/product/[id]` | `app/product/[id]/page.tsx` | 4 MINERVA capability pages, statically generated from `data/products.ts`; video at `/videos/feat-{id}.mp4`. `params` is a Promise (Next 16). |
| `/blog` | `app/blog/page.tsx` | "Coming soon" placeholder. |
| `POST /api/contact` | `app/api/contact/route.ts` | Validates + sanitizes (`lib/validation.ts`), in-memory rate limit 5/hour/IP, writes `ContactSubmission` via Prisma. DB errors are logged and **still return 200**. `GET` returns API info. |

Also `error.tsx`, `not-found.tsx`, `loading.tsx`, and `icon.png` / `apple-icon.png` / `favicon.ico` in `app/`.

Each subpage composes `<Navbar />` + content + `<Footer />` itself (no shared layout chrome beyond `app/layout.tsx`).

## Home page section order (`app/page.tsx`)

Follows the brief's page numbering. Anchor ids matter — `Navbar`, `SectionNav`, and `Footer` link to them.

1. Cover `#home` — background video `/videos/video-dashboard.mp4` + `bg-deep/75` scrim (inline in page.tsx)
2. `PartnersBar` (Ericsson, Impactto — `data/partners.ts`, logos grayscale)
3. `SectionNav` (sticky in-page tabs with IntersectionObserver)
4. `WhoWeAreSection` `#who-we-are` (02)
5. `ChallengeSection` (03)
6. `TechnologySection` `#technology` (04–05): principles lattice, interactive 7-stage chain (client state), 6 foundation layers, "5G is an enabler" note
7. `MinervaFlagshipSection` `#product` (06): sub-brand zone, overrides `--color-accent` locally, 4 `ProductCard`s (desktop grid / mobile snap rail)
8. Proof `#portfolio` (07) — inline in page.tsx; hackathon photo, links to `/portofolio`
9. `ImplementationSection` `#implementation` (08): architecture chain + pilot photos
10. Impact `#applications` (09) — inline; `impactMetrics` from `data/products.ts`. **These numbers have no source; a code comment says to treat them as indicative only.** Don't add more unsourced numbers.
11. `IndustriesSection` `#industries` (10)
12. `TimelineSection` `#timeline` — roadmap from `data/timeline.ts`, uses `components/ui/timeline.tsx`
13. `WhyFutureTechSection` `#why-us` (12)
14. Vision `#about` (13) — inline; `data/about.ts`
15. `TeamSection` (hard-coded members in the component; one member intentionally hidden)
16. `Footer` — contains the `#contact` section + form (client component posting to `/api/contact`) and the legal footer

If you add/rename a section id, update `SECTIONS` in `components/SectionNav.tsx`, `NAV_LINKS` in `components/Navbar.tsx`, and the Explore list in `components/Footer.tsx`.

## Content lives in `data/`

Copy is kept out of components where possible:
- `profile.ts` — Who We Are, Industrial Challenge, implementation stages, industries (6), Why Future Tech. Company voice only.
- `technology.ts` — flow stages (7), foundation layers (6), principles (3). Intentionally non-quantitative.
- `products.ts` — 4 MINERVA capabilities, `impactMetrics`, unused `morePotentialImpact`.
- `timeline.ts` — roadmap entries; optional `href` makes an entry link to a detail page, `images` adds a photo grid.
- `use-case-2.ts` — IntegrateX Use Case 02 (source: IntegrateX PDF pp. 13–18; budget intentionally omitted).
- `partners.ts`, `about.ts`.

## Design system (`app/globals.css` + `components/ui/section.tsx`)

"Enterprise industrial" (AVEVA / Siemens) look. Rules stated in the CSS header and followed throughout:
- **Square corners** (all `--radius-*` = 0), **no shadows**, no decorative gradients/glow, nothing scales on hover. Elevation = 1px hairlines.
- Colour tokens (use these Tailwind names, not raw hex): `surface`, `surface-alt`, `surface-sunken`, `deep` (#0f1720 navy), `deep-soft`, `ink`, `ink-strong`, `ink-muted`, `ink-subtle`, `on-deep`, `on-deep-muted`, `accent` (MINERVA red #d32f2f), `accent-hover`, `accent-soft`, `accent-on-deep`, `accent-green*`, `line`, `line-strong`, `line-on-deep`, plus `minerva-red-*/green-*/navy/slate-1..4`. shadcn bridge tokens (`primary`, `border`, `ring`, `destructive`…) are mapped onto these.
- Type utilities: `type-display`, `type-headline`, `type-title`, `type-stat`, `type-lead`, `type-eyebrow`; `rule-accent` / `rule-accent-on-deep` add the red|green underline bar; `lattice` / `lattice-on-deep` hairline grid; `scrollbar-hide`; `font-minerva`.
- `scroll-padding-top` in `html` must match sticky header height (9rem mobile, 11.5rem ≥ md).

Layout primitives (`components/ui/section.tsx`): `Section` (tone `light | alt | deep`, padded, max-w-7xl container), `Band` (full-bleed), `Eyebrow`, `SectionHeader` (`align="center" | "start"`, tone-aware), `Lattice` + `Cell` (hairline grid), `Stat` (has `source` prop — use it for any figure).

Buttons/links: `components/ui/action.tsx` → `Action` (link; `external` opens new tab) and `ActionButton`, variants `solid | accent | outline | onDeep | quiet`, sizes `md | sm`. Prefer these over `components/ui/button.tsx`.

Brand marks: `components/brand/FutureTechMark.tsx` (`/brand/future-tech-logo-reference.png`) and `MinervaMark.tsx` (`/logo/minerva.png`), both cropped via `next/image` inside a fixed box.

Conventions seen in code: section components are named exports in PascalCase files (except `timeline-section.tsx`); plain `<img>` with `eslint-disable-next-line @next/next/no-img-element` is common; `"use client"` only where state is needed (Navbar, SectionNav, TechnologySection, Footer, error). British spelling in copy ("optimisation", "contextualised"). Comments explain *why* and reference brief page numbers.

## Dead / legacy code

Not imported anywhere (safe to ignore, check before deleting):
- `components/Lanyard.tsx` (+ `components/card.glb`, `components/lanyard.png`) — old 3D physics team cards; the only user of three/R3F/rapier/meshline.
- `components/ErrorBoundary.tsx`
- `components/ui/contact.tsx`, `components/ui/contact-professional.tsx` (old contact forms) and therefore `ui/checkbox`, `ui/input`, `ui/label`, `ui/textarea`, `ui/button` are effectively unused.
- `data/products.ts` → `morePotentialImpact`; `Product.icon` (intentionally not rendered, see `ProductCard.tsx` comment).
- `public/3d-model/*`, `public/*.json` (simulation/notification/product data), `public/compro-dashboard.gif`, `public/diagram.png`, `public/images/icon*.png` — leftovers from an earlier site.
- `.history/` — VS Code Local History snapshots (gitignored but some files are tracked). Ignore.
- `global.d.ts` contains a stray broken line (`-src / vite - env.d.ts;`) and a fallback `declare module "three"` shim — legacy from a Vite setup.

## Known gaps / gotchas

- `lib/seo.ts` OG image defaults to `/og-image.jpg`, which **doesn't exist** in `public/`.
- `WhoWeAreSection` and `MinervaFlagshipSection` comments mention "Barlow" font and Future Tech "blue" accent — outdated; the accent is now red and headings are Orbitron.
- Contact email/phone (`minervaenergyid@gmail.com`, +62 822-1725-7007) are hard-coded in Navbar, Footer and `lib/seo.ts`; the office address differs slightly between Footer (Sukapura, Dayeuhkolot) and the JSON-LD schema (Bojongsoang); legal address is Tangerang.
- Rate limiting is in-memory (resets per server instance; not effective on serverless).
- `sanitizeString` HTML-escapes before storing, so DB rows contain entities like `&#x27;`.
- Security headers are set globally in `next.config.ts` (HSTS, X-Frame-Options SAMEORIGIN, etc.).
- Site URL default and social handles in `lib/seo.ts` still use the old "minerva-energy" naming.

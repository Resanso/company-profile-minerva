# Future Tech / MINERVA — Company Profile Site

Codebase knowledge for working in this repo. Last updated 2026-10-21.

## What this is

A bilingual (English / Bahasa Indonesia) multi-page company-profile website for **Future Tech** (legal entity: PT Teknologi Industri Futuristik, Tangerang, NIB 2109260026016) and its flagship product **MINERVA — Industrial Intelligence Platform** (digital twin + industrial AI). Audience is B2B/enterprise: industrial decision makers, strategic partners (Ericsson etc.), government/SOE, investors.

Content direction comes from **`Final Brief — Future Tech Company Profile Redesign (1).md`** (repo root). Read its §13 "Non-negotiables" before changing copy. Key ones:

- MINERVA is the centrepiece of the technology narrative, but Future Tech (company) and MINERVA (product) are kept separate.
- Ericsson Hackathon 2025 win must be clearly visible.
- **Confidentiality (Dec 2026):** the founding team's 2024 metals-processing research is NOT a Future Tech project and is confidential. Never mention the client, the metal, the site, its photos, 3D models or figures anywhere on the site. Plant photos and casthouse 3D models were moved out to `../_removed_from_site/`.
- **Never fabricate quantitative impact.** Distinguish PoC / pilot / implementation / deployment.
- 5G is an enabler, not the company's identity. AI is a capability, not the whole positioning.
- Ecosystem/partners: Ericsson + other *validated* partners only; every partner shows its relationship label.

The company vision (Future Tech Industries — deep tech for security, food and resource systems; `visionMission` in `data/*/about.ts`) is deliberately broader than the site. **Decision (Oct 2026): the site keeps its industrial-intelligence positioning**; the broader vision appears only on `/about`. Don't add security/food/climate industries or copy elsewhere unless asked.

Structure and layout follow **siemens.com** (hub home page, mega menu, depth on sub-pages); motion follows **hire.ada4career.com** (quiet rises, blur-in words, live dots, step walkthrough).

Project facts (IntegrateX use cases) come from the IntegrateX proposal PDF at `../../GMF Use Case/Future Tech MINERVA Project IntegrateX Impactto Komdigi Ericsson.pdf`. Budget figures are intentionally never shown.

`README.md` is outdated. Trust the code, this file and the brief.

## Stack

- **Next.js 16.0.7** (App Router, RSC, Turbopack), **React 19.2**, **TypeScript 5** strict, alias `@/*` → repo root.
- **Tailwind CSS 4** via `@tailwindcss/postcss`; tokens in `app/globals.css` under `@theme inline` (no tailwind.config).
- **motion** (`motion/react`) for animation. **lucide-react** icons. `cn()` in `lib/utils.ts`; `class-variance-authority` for `Action` variants.
- **Prisma 6** + PostgreSQL (Neon), only for contact submissions.
- Fonts: Inter (body) + Orbitron (headings, `type-*`), via `next/font/google` in `app/[lang]/layout.tsx`.
- Use **pnpm** (`pnpm-lock.yaml` is the newer lockfile). Scripts: `dev`, `build`, `start`, `lint`. No test suite.
- Don't run `pnpm build` while `pnpm dev` is running: they share `.next` and the dev server starts returning 404s. Stop dev (or `rm -rf .next`) first.

## Environment

`.env*` is gitignored. Needs `DATABASE_URL`, `DIRECT_URL` (Neon). `prisma generate` (postinstall) fails without `DATABASE_URL`; any placeholder URL works because it doesn't connect — without it `next build` fails type-checking `scripts/test-db.ts`. Optional: `NEXT_PUBLIC_SITE_URL` (default `https://minerva-energy.com`), `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`.

## Routing & i18n

- Locales: `en`, `id` (`lib/i18n.ts`). Every page lives under `app/[lang]/`. `app/[lang]/layout.tsx` is the **root layout** (sets `<html lang>`, fonts, JSON-LD); there is no `app/layout.tsx`.
- Retired URLs redirect in `next.config.ts` (`/integratex`, `/[lang]/projects/integratex-asset-tracking` → forklift PoC). Redirects run before the proxy.
- **`proxy.ts`** (Next 16's renamed middleware) redirects any un-prefixed path to `/<locale>/...` using the `NEXT_LOCALE` cookie, then `Accept-Language`, then `en`. It skips `/api`, `/_next` and files with extensions.
- **Write internal hrefs unprefixed** (`/projects`) in data and components, and render them with `Link` from `@/components/ui/link` (or `Action`), which adds the current locale. Use `next/link` only for the language toggle.
- The language toggle (`Navbar` → `LanguageToggle`) swaps the locale segment and sets the cookie.
- Static generation: `generateStaticParams` for locales, project slugs and product ids. Unknown values go to `notFound()` (don't add `dynamicParams = false` — it caused spurious 404s in dev).

### Routes (`app/[lang]/(site)/` — the route group adds Navbar + Footer + `MotionProvider`)

| Path | Content |
|---|---|
| `/` | Hub: `HomeHero` (plant photo + live MINERVA layer panel) → latest-project strip → partners → press strip → **Proven in the field** (project cards) → technology tabs → MINERVA spotlight → industries → news → explore tiles |
| `/technology` | Hero with the isometric 7-stage chain scene → challenge (03) → principles, interactive chain, foundation (04–05) → implementation (08) → applications (09) |
| `/minerva` | MINERVA full section (architecture diagram + capability cards) → projects running it |
| `/product/[id]` | 4 capability pages (video `/videos/feat-{id}.mp4`) |
| `/projects` | Project cards → capability × project matrix → hackathon recognition |
| `/projects/[slug]` | Case study: stage + highlights → facts + challenge → objectives → **walkthrough** → solution-fit table → capabilities/stack/partners → scope note → gallery → more projects |
| `/industries` | 6 industry cards (looping isometric scene, problem, chips, "Proven here") → applications |
| `/industries/[slug]` | Industry depth: summary + scene → challenges → problem → capability → how → assets & data sources + use cases → proof (projects) or "where to start" + PoC-to-deployment path → other industries |
| `/about` | Who we are → vision/mission + closing statement (13) → why Future Tech (12) → team → ecosystem & recognition (11) |
| `/news` | News & milestones (replaced the old roadmap — past/current events only, no targets) → press coverage (`#media`) |
| `/contact` | Contact details + form (`ContactForm`, posts to `/api/contact`) |
| `/portofolio` (sic, kept for old links) | Hackathon 2025 article, EN/ID, + hackathon press coverage |
| `/blog` | Placeholder, `noindex` |

`POST /api/contact` (`app/api/contact/route.ts`): validates + sanitizes (`lib/validation.ts`), in-memory 5/hour/IP rate limit, writes `ContactSubmission` via Prisma. DB errors are logged and **still return 200**.

## Content model (`data/`)

- `data/en/*.ts` — English source of truth: `ui.ts` (all interface copy), `about.ts` (vision/mission, team), `partners.ts` (partners + ecosystem, `Relationship` labels), `products.ts` (4 capabilities + `minervaArchitecture`), `profile.ts` (who we are, challenge, implementation stages, applications, industries, why us), `technology.ts` (flow stages, foundation, principles, home `technologyTopics`), `projects.ts` (projects, `capabilities`, `hackathonRecognition`), `news.ts`, `hackathon.ts` (article).
- `data/id/*.ts` — Indonesian. `data/id/localize.ts` copies each English record and overrides only text fields by slug/id/index, so structural fields (slugs, stages, hrefs, images, capability ids) stay single-sourced; a missing translation throws at load.
- `data/content.ts` — `enContent`, `type Content`, `getContent(lang)`, `getProject(lang, slug)`. `idContent` is typed `Content`, so a missing key is a compile error.
- `data/en/industries.ts` — 6 industries with depth fields (summary, challenges, approach, assets, useCases, firstStep). Describes how the platform applies; claims nothing beyond linked projects.
- `data/press.ts` — verified press coverage (hackathon 2025 + GSIH launch Aug 2026), shared by both locales (original headlines). Media call the team **"Future of Tech"**. Only add an article after opening it and confirming the mention.
- `data/navigation.ts` — `buildNavigation(content)` drives the mega menu, mobile menu and footer.
- **`ui.ts` must contain strings only** (it is passed to client components). Templates use `{placeholder}`; fill with `fill()` from `lib/i18n.ts`.
- Pages get content with `pageContext(params)` and metadata with `pageMetadata(lang, path, title, desc)` from `lib/page.ts` (canonical + hreflang via `lib/seo.ts`).
- **Adding copy:** add to `data/en/...`, then the same key to `data/id/...` — `tsc` tells you what is missing.

### Projects (the industrial proof)

`data/en/projects.ts`: `integratex-forklift-safety` only (PoC for GMF AeroAsia on Ericsson Private 5G, tested at Garuda Spark Innovation Hub, Biomedical Campus BSD; Future Tech = main contractor for Use Case 2; **only Use Case 02 went ahead, on one forklift**, "PoC implemented · 26 Nov 2026"). Use Case 01 (engine/APU stand tracking) did not happen — don't reintroduce it. Describe the PoC's objectives, not results, until there is a PoC report. Highlight values must stay short (one number/word) to fit the card grid; put words in the label.

## Design system (`app/globals.css`, `components/ui/section.tsx`)

- Square corners, no shadows, no decorative gradients, nothing scales on hover; elevation = 1px hairlines.
- Colour tokens: `surface`, `surface-alt`, `surface-sunken`, `deep` (#0f1720), `deep-soft`, `ink`/`ink-strong`/`ink-muted`/`ink-subtle`, `on-deep`/`on-deep-muted`, `accent` (MINERVA red), `accent-on-deep`, `accent-green` (used for **Pilot** stage), `line`/`line-strong`/`line-on-deep`, `minerva-*`.
- Type utilities: `type-display`, `type-headline`, `type-title`, `type-stat`, `type-lead`, `type-eyebrow`; `rule-accent(-on-deep)`, `lattice`, `scrollbar-hide`, `font-minerva`, `shimmer`.
- Primitives: `Section`, `Band`, `Eyebrow`, `SectionHeader`, `Lattice` + `Cell`, `Stat` (section.tsx); `PageHero` (page-hero.tsx); `Action`/`ActionButton` (action.tsx — press nudges 1px); `Link` (link.tsx).
- Stage chips: `StageBadge` in `components/projects/ProjectCard.tsx` — Pilot = solid green, PoC = outlined red + live dot.

## Motion (`components/motion/index.tsx`)

`MotionProvider` (reducedMotion="user"), `useAutoStep`, `Reveal`, `RevealGroup` + `RevealItem` (stagger; `as="li"` for lists; **`surface="bg-…"` for items on a lattice** so the background doesn't fade and expose grey lattice lines), `BlurWords`, `CountUp` (skips values like "5G"), `LiveDot`, `DrawLine`, `EASE_OUT`. CSS: `animate-rise`, `.shimmer`, `pulse-travel` keyframes. Rule: quiet and functional — only live/in-progress states loop; everything respects reduced motion.

Signature interactions: `HomeHero` (photo push-in + MINERVA layer panel with rail pulse and per-layer mini visuals), mega menu panel rise, `TechnologyTabs` (shared-layout indicator), chain detail cross-fade (`TechnologySection`), `MinervaArchitecture` (connector pulses), `ProjectWalkthrough` (auto-advancing steps with counter + progress, pauses on hover/focus/off-screen).

## Isometric scenes (`components/iso/`)

ADA-style line-art engine. `primitives.tsx`: projection (`useIso`), `IsoStage`, `Box`, `Wire` (twin), `Zone` (floor / dashed geofence), `Signal`, `Packet`, `Tag`, `Pin`, `Screen`, `Person`, `Cone`; every element takes a `state` (hidden → on → hl → alert) so chapters drive the drawing. `scenes.tsx`: `HeroScene` (7-stage chain), `projectScenes[slug]` (step count = project pipeline length), `industryScenes[slug]` (4 chapters via `makeIndustryScene`). `SceneLoop` plays a scene on a loop while on screen (cards, heroes); `ProjectWalkthrough` syncs a project scene to its step list. Pin labels come from `ui.iso`.

## Brand & media

- Logo: `public/brand/future-tech-logo.png` (transparent) and `future-tech-logo-on-dark.png` (white wordmark) via `FutureTechMark` (`onDark`, size with a height class).
- `public/pilot/Pilot2.jpeg` (home hero) is retouched: a university logo on a jacket sleeve was removed. It and `Pilot.jpeg` are saved upright (EXIF applied) at web size; the originals are in git history.

## Analytics (Google Analytics 4)

- `components/Analytics.tsx` (in `app/[lang]/layout.tsx`) loads GA4 via `next/script`, **production only**. ID from `NEXT_PUBLIC_GA_ID`, falling back to `G-Z33MD36LG2` (`lib/analytics.ts`).
- `request_briefing_click`: sent automatically for any click on a link to `/contact` (one delegated listener; no per-button wiring). Params: `cta_location` (nearest `data-analytics-area` — `header`, `mobile_menu`, `hero`, `footer_cta`, `footer` — else the section id, else the page path), `cta_text`, `language`.
- `generate_lead`: sent by `ContactForm` on a successful submit. Params: `form`, `language`.
- Traffic is GA4's automatic `page_view` (client-side navigations via enhanced measurement).
- To test without touching the live property: `NEXT_DIST_DIR=.next-verify NEXT_PUBLIC_GA_ID=G-TEST000000 pnpm build`, then `NEXT_DIST_DIR=.next-verify npx next start -p 3100` and inspect `window.dataLayer`. `NEXT_DIST_DIR` also lets a production build run beside `next dev`.

## Dead / legacy code

Not imported anywhere: `components/Lanyard.tsx` (+ `components/card.glb`, `lanyard.png`; the only user of three/R3F/rapier/meshline), `components/ErrorBoundary.tsx`, `components/ui/contact.tsx`, `components/ui/contact-professional.tsx`, and therefore `ui/button`, `ui/checkbox`, `ui/input`, `ui/label`, `ui/textarea`. Lint errors in the repo come only from these. Also unused: `public/3d-model/*` (~138 MB), `public/*.json`, `public/compro-dashboard.gif`, `public/diagram.png`, `public/images/icon*.png`, `.history/`. `global.d.ts` has a stray broken line from an old Vite setup.

## Known gaps

- `/og-image.jpg` (default OG image in `lib/seo.ts`) doesn't exist.
- Contact email/phone hard-coded in `ContactForm`, `Footer`, `lib/seo.ts`; JSON-LD address differs slightly from the footer.
- Rate limiting is in-memory; `sanitizeString` HTML-escapes before storing.
- No sitemap/robots routes yet.

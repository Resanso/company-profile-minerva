# Future Tech / MINERVA — Company Profile Site

Codebase knowledge for working in this repo. Last updated 2026-12-27.

## What this is

A bilingual (English / Bahasa Indonesia) multi-page company-profile website for **Future Tech** (legal entity: PT Teknologi Industri Futuristik, Tangerang, NIB 2109260026016) and its flagship product **MINERVA — Industrial Intelligence Platform** (digital twin + industrial AI). Audience is B2B/enterprise: industrial decision makers, strategic partners (Ericsson etc.), government/SOE, investors.

**Source of truth since Dec 2026:** the Company Profile PDF `../../General/FTI-Company-Profile-Redesign/FTI_Company_Profile_2026_EN_draft-v14.pdf` (handover: `HANDOVER_WEB_SYNC_2026-12.md`, untracked; it contains confidential vocabulary — never commit it). Older content direction comes from **`Final Brief — Future Tech Company Profile Redesign (1).md`** (repo root). Read its §13 "Non-negotiables" before changing copy. Key ones:

- MINERVA is the centrepiece of the technology narrative, but Future Tech (company) and MINERVA (product) are kept separate.
- Ericsson Hackathon 2025 win must be clearly visible.
- **Confidentiality (Dec 2026):** the founding team's 2024 research is NOT a Future Tech project and is confidential. It may appear only as the generic 2024 line in `history` (`data/*/about.ts`). Never name the client, material, site, research partner or figures, never link it to MINERVA's origin, and never show the hackathon pitch figures (removed from `/portofolio`). No process-equipment vocabulary from that research anywhere (the banned word list is in the handover, §1.2) (copy, alt text, metadata, JSON). Plant photos, plant 3D models, old app recordings (`public/videos`, `compro-dashboard.gif`) and simulation JSON were moved out to `../_removed_from_site/`; **they are still in git history and the repo is public**.
- **Never fabricate quantitative impact.** The only figures allowed are the IntegrateX KPI logbook results (`results` in `data/en/projects.ts`). FLUX runs on demo data: never show its energy/yield numbers. Every capability carries a maturity label (`ui.maturity`: Proven in a project / Working prototype / In development / Target sector).
- 5G is an enabler, not the company's identity. AI is a capability, not the whole positioning.
- Ecosystem/partners (`data/en/partners.ts`): only the organisations in the profile, each with its relationship label (`PartnerLogo`), grayscale logos; IntegrateX has no logo and is set as text.
- MINERVA = platform with two applications: **ARGUS** (vision safety; proven in IntegrateX UC-2; the hardware is the "ARGUS edge kit") and **FLUX** (process intelligence; in development, demo data, status line must sit next to its screens). Never write "MINERVA Safety Edge kit" or mention a MINERVA Edge sensor node.
- Facility photos are not cleared: `SHOW_FACILITY_PHOTOS = false` in `lib/flags.ts`.

The company vision (Future Tech Industries — deep tech for security, food and resource systems; `visionMission` in `data/*/about.ts`) is deliberately broader than the site. **Decision (Oct 2026): the site keeps its industrial-intelligence positioning**; the broader vision appears only on `/about`. Don't add security/food/climate industries or copy elsewhere unless asked.

Structure follows **siemens.com** (hub home page, mega menu, depth on sub-pages). Since Dec 2026 the visual direction follows **palantir.com** as a reference, not a template: film hero, regular-weight headlines, ruled layouts, charcoal and off-white, small mono labels.

Project facts (IntegrateX use cases) come from the IntegrateX proposal PDF at `../../GMF Use Case/Future Tech MINERVA Project IntegrateX Impactto Komdigi Ericsson.pdf`. Budget figures are intentionally never shown.

`README.md` is outdated. Trust the code, this file and the brief.

## Stack

- **Next.js 16.0.7** (App Router, RSC, Turbopack), **React 19.2**, **TypeScript 5** strict, alias `@/*` → repo root.
- **Tailwind CSS 4** via `@tailwindcss/postcss`; tokens in `app/globals.css` under `@theme inline` (no tailwind.config).
- **motion** (`motion/react`) for animation. **lucide-react** icons. `cn()` in `lib/utils.ts`; `class-variance-authority` for `Action` variants.
- **Prisma 6** + PostgreSQL (Neon), only for contact submissions.
- Fonts via `next/font/google` in `app/[lang]/layout.tsx`: Inter with the optical-size axis (body and headlines, regular weight), IBM Plex Mono (labels, `type-eyebrow`), Orbitron only for product names (`font-minerva`, not preloaded).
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
| `/` | Hub, numbered bands: `HomeHero` (film, tagline, no stats bar) → latest-project bar → partners → press strip → `ScrollStatement` → 01 Proven (`FeaturedProject`, recognition + 2024 research) → 02 `TechnologyIndex` → 03 MINERVA spotlight → 04 `BusinessModel` ("How we work", `#business-model`) → 05 industries → 06 news → 07 explore → closing CTA in `Footer`. Adding a band means renumbering the `index` props |
| `/technology` | Hero with the isometric 7-stage chain scene → challenge (03) → principles, interactive chain, foundation (04–05) → implementation (08) → applications (09) |
| `/minerva` | Statement → **ARGUS** (annotated photo; tested / in development / where it fits) → **FLUX** (annotated twin, status line, 7 capabilities as numbered rows) → what works today (graded) → deployment & data posture → projects running it |
| `/product/[id]` | Retired: redirects to `/minerva` (`next.config.ts`) |
| `/projects` | Project cards → capability maturity table (`MaturityTable`, `capabilityMaturity`) → hackathon recognition |
| `/projects/[slug]` | Case study: stage + highlights → facts + challenge → `ProjectRecord` (parties with logos and roles, timeline, **PASS + KPI table + footnote**) → objectives → how it works (`AnnotatedImage` + numbered steps; iso walkthrough only if no `howItWorks`) → solution-fit table → capabilities/stack/built/handed over → scope note → gallery → more projects |
| `/industries` | 6 sector cards (no "Target sector" badge) and application line → applications. Target sectors must not suggest a project exists. `mining-smelting` → `mining-metals` and `fmcg` → `manufacturing` redirect |
| `/industries/[slug]` | Industry depth: summary + scene → challenges → problem → capability → how → assets & data sources + use cases → proof (projects) or "where to start" + PoC-to-deployment path → other industries |
| `/about` | Who we are → **profile + 7-step dated history** (`ProfileHistory`; dates match `/news`) → vision/mission + closing → **values** as typographic rows → why Future Tech → team (3, with photos) → ecosystem grouped by hackathon / Garuda Spark / IntegrateX |
| `/news` | News & milestones (replaced the old roadmap — past/current events only, no targets) → press coverage (`#media`) |
| `/contact` | Contact details + form (`ContactForm`, posts to `/api/contact`) |
| `/portofolio` (sic, kept for old links) | Hackathon 2025 article, EN/ID, + hackathon press coverage. No pitch figures |
| `/blog` | Placeholder, `noindex` |

`POST /api/contact` (`app/api/contact/route.ts`): validates + sanitizes (`lib/validation.ts`), in-memory 5/hour/IP rate limit, writes `ContactSubmission` via Prisma. DB errors are logged and **still return 200**.

## Content model (`data/`)

- `data/en/*.ts` — English source of truth: `ui.ts` (all interface copy), `about.ts` (vision/mission, `profile`, `history`, `values`, team), `partners.ts` (`partners` strip + grouped `ecosystem`, free-text labels), `products.ts` (`minerva` statement + `today`, `argus`, `flux`, `minervaApps`, `dataPosture`), `profile.ts`, `technology.ts` (home `technologyTopics` link to an `app`), `projects.ts` (projects incl. `parties`/`timeline`/`results`/`built`/`handedOver`/`howItWorks`, `capabilities`, `capabilityMaturity`, `hackathonRecognition`), `news.ts`, `hackathon.ts`.
- `data/id/*.ts` — Indonesian. `data/id/localize.ts` copies each English record and overrides only text fields by slug/id/index, so structural fields (slugs, stages, hrefs, images, capability ids) stay single-sourced; a missing translation throws at load.
- `data/content.ts` — `enContent`, `type Content`, `getContent(lang)`, `getProject(lang, slug)`. `idContent` is typed `Content`, so a missing key is a compile error.
- `data/en/industries.ts` — 6 sectors with `status` and `application` plus depth fields (summary, challenges, approach, assets, useCases, firstStep). Claims nothing beyond linked projects.
- `data/en/business.ts` — how we work + business model in one band: 5 engagement stages, then 3 parts (build / run / support, one sentence + how you pay). Keep it short. It is the *intended* commercial architecture: write "may include", never prices, customers, contracts or subscription counts. MINERVA INTEL is not described because no company material supports it (Dec 2026).
- `data/press.ts` — verified press coverage (hackathon 2025 + GSIH launch Aug 2026), shared by both locales (original headlines). Media call the team **"Future of Tech"**. Only add an article after opening it and confirming the mention.
- `data/navigation.ts` — `buildNavigation(content)` drives the mega menu, mobile menu and footer.
- **`ui.ts` must contain strings only** (it is passed to client components). Templates use `{placeholder}`; fill with `fill()` from `lib/i18n.ts`.
- Pages get content with `pageContext(params)` and metadata with `pageMetadata(lang, path, title, desc)` from `lib/page.ts` (canonical + hreflang via `lib/seo.ts`).
- **Adding copy:** add to `data/en/...`, then the same key to `data/id/...` — `tsc` tells you what is missing.

### Projects (the industrial proof)

`data/en/projects.ts`: `integratex-forklift-safety` only (PoC for GMF AeroAsia on Ericsson Private 5G, tested at Garuda Spark Innovation Hub, Biomedical Campus BSD; Future Tech = main contractor for Use Case 2; **only Use Case 02 went ahead, on one forklift**, "PoC implemented · 26 Nov 2026"). Use Case 01 (engine/APU stand tracking) did not happen — don't reintroduce it. Results shown are the final KPI logbook (PASS; K3 passed with a note) — awaiting Adrian's confirmation against the logbook; don't add any other figure. Highlight values must stay short (one number/word) to fit the card grid; put words in the label.

## Design system (`app/globals.css`, `components/ui/section.tsx`)

- Square corners, no shadows, no decorative gradients (the hero scrim is the only one), nothing scales on hover; elevation = 1px hairlines.
- Palette: `deep` charcoal #0B0F14, `deep-soft`, `surface-alt` off-white #F3F4F3, ink greys; brand blue `accent` #01357E, `signal` and `teal`/`accent-on-deep` used sparingly for labels and markers. MINERVA red/green only inside product UI. No glassmorphism, glows, background grids, icons in boxes, watermark numerals, thick accent side bars, or gradient text.
- Type: `type-hero` (home only), `type-display`, `type-headline`, `type-title`, `type-item` (**every** item title in a grid or list), `type-stat`, `type-lead`, `type-eyebrow` (mono label; also item numbers "01"). Headlines are sentence case, weight 400: don't add `font-light` or `font-semibold`.
- Primitives: `Section`, `SectionHeader` (hairline + label row, optional `index`, `lead`, `action`), `SectionLabel` (same row without a headline), `ScrollStatement`, `Lattice` + `Cell`, `Eyebrow` (section.tsx); `PageHero`; `Action` (variants solid / light / accent / outline / onDeep / quiet; use the `arrow` prop, never a typed "→"); `Link`. Content width is `max-w-site`.
- App screens are shown whole (`object-contain`), never cropped; only photos may fill a frame (`object-cover`). `argus-live.webp` is the ARGUS live view in simulation mode, cropped so no client name shows: keep `ui.minerva.argusNote` next to it.
- Stage chips: `StageBadge` in `components/projects/ProjectCard.tsx`. Maturity chips: `MaturityBadge` (proven = solid, prototype = outlined, development/target = dashed).
- Diagrams are annotated real images: `AnnotatedImage` (teal numbered dots, white leader lines, navy plates; positions in % in the data; plates in the lower half anchor by their bottom; on mobile the plates become a list). Each dot must point at something visible — check after changing a photo.

## Motion (`components/motion/index.tsx`)

`MotionProvider` (reducedMotion="user"), `useAutoStep`, `Reveal`, `RevealGroup` + `RevealItem` (stagger; `as="li"` for lists; **`surface="bg-…"` for items on a lattice** so the background doesn't fade and expose grey lattice lines), `MaskWords` (CSS mask reveal, runs before hydration), `ImageReveal`, `CountUp` (skips values like "5G"), `LiveDot`, `DrawLine`, `EASE_OUT`. CSS: `.hero-rise` / `.mask-word` (above the fold, so they never delay LCP), `.scroll-ink` (scroll-driven), `animate-rise`, `.shimmer`, `pulse-travel` keyframes. Rule: quiet and functional — only live/in-progress states loop; everything respects reduced motion.

**Page transition** (`components/motion/PageTransition.tsx`, mounted in the site layout, after palantir.com): a slanted charcoal panel (`deep`, thin teal edges) with the logo wipes across on every internal link click (caught on `window`, no per-link wiring), about 1 s in total. Skipped for reduced motion, back/forward, anchors on the same page and the language toggle.

Signature interactions: `CapabilityExplorer` (/industries/[slug]: problem list + a two-beat figure, problem → capability; figures in `CapabilityFigure`, chosen per row by `visuals` in `data/en/industries.ts`; schematic, never add values), `FragmentedDataDiagram` (/technology challenge: scattered sources and plant pieces join into one model; loops on screen), mega menu panel rise, transparent nav over the film (`--nav-h`), `TechnologyIndex` (numbered disclosure list with synced image), chain detail cross-fade (`TechnologySection`), annotation plates rising in, `ProjectWalkthrough` (only for projects without `howItWorks`). `RevealGroup as="ol|ul"` renders the list itself.

## Isometric scenes (`components/iso/`)

ADA-style line-art engine. `primitives.tsx`: projection (`useIso`), `IsoStage`, `Box`, `Wire` (twin), `Zone` (floor / dashed geofence), `Signal`, `Packet`, `Tag`, `Pin`, `Screen`, `Person`, `Cone`; every element takes a `state` (hidden → on → hl → alert) so chapters drive the drawing. `scenes.tsx`: `HeroScene` (7-stage chain), `projectScenes[slug]` (step count = project pipeline length), `industryScenes[slug]` (4 chapters via `makeIndustryScene`). `SceneLoop` plays a scene on a loop while on screen (cards, heroes); `ProjectWalkthrough` syncs a project scene to its step list. Pin labels come from `ui.iso`.

## Brand & media

- Logo: `public/brand/future-tech-logo.png` (transparent) and `future-tech-logo-on-dark.png` (white wordmark) via `FutureTechMark` (`onDark`, size with a height class).
- Hero film: `components/home/HeroVideo.tsx` + `public/video/` (20 s silent loop: `hero.webm`, `hero.mp4`, `hero-portrait.mp4` for phones, posters). Encoded from the master in `../../Brand Film/Hero Video` (never edit the masters), **without** the closing logo and one shot not cleared for the web. The poster is the LCP; no video under reduced motion, save-data or 2G.
- `public/demoday/*.jpg` (IntegrateX Demo Day, 2000×1125, EXIF stripped) and `public/minerva/flux-*.webp` (anonymised FLUX screens; never take new screenshots of the live app). Operator faces appear in `alert-phone.jpg` and `forklift-presenter.jpg`: consent still to be confirmed. `public/pilot/*` is no longer used.

## Analytics (Google Analytics 4)

- `components/Analytics.tsx` (in `app/[lang]/layout.tsx`) loads GA4 via `next/script`, **production only**. ID from `NEXT_PUBLIC_GA_ID`, falling back to `G-Z33MD36LG2` (`lib/analytics.ts`).
- `request_briefing_click`: sent automatically for any click on a link to `/contact` (one delegated listener; no per-button wiring). Params: `cta_location` (nearest `data-analytics-area` — `header`, `mobile_menu`, `hero`, `footer_cta`, `footer` — else the section id, else the page path), `cta_text`, `language`.
- `generate_lead`: sent by `ContactForm` on a successful submit. Params: `form`, `language`.
- Traffic is GA4's automatic `page_view` (client-side navigations via enhanced measurement).
- To test without touching the live property: `NEXT_DIST_DIR=.next-verify NEXT_PUBLIC_GA_ID=G-TEST000000 pnpm build`, then `NEXT_DIST_DIR=.next-verify npx next start -p 3100` and inspect `window.dataLayer`. `NEXT_DIST_DIR` also lets a production build run beside `next dev`.

## Dead / legacy code

Dec 2026 clean-up removed Lanyard, ErrorBoundary, the old contact components and `ui/button|checkbox|input|label|textarea`, the product pages, `ProductCard`, `MinervaArchitecture`, `CapabilityMatrix`, and moved `.history/` out; `pnpm lint` is clean. The three/R3F/rapier/meshline dependencies are now unused but still in `package.json`. Still unused: `public/diagram.png`, `public/images/icon*.png`, `public/pilot/*`, `public/partners/ericsson.png`.

## Known gaps

- `/og-image.jpg` (default OG image in `lib/seo.ts`) doesn't exist.
- Contact details are hard-coded in `ContactForm`, `Footer`, `lib/seo.ts` (operational office: Garuda Spark Innovation Hub, Biomedical Campus BSD, street name still to be added; the registered seat stays Kota Tangerang; email is still the Gmail address until a company domain exists).
- Rate limiting is in-memory; `sanitizeString` HTML-escapes before storing.
- No sitemap/robots routes yet.

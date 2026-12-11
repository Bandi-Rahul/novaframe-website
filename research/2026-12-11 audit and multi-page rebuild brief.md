# Novaframe: audit findings and multi-page rebuild brief

**For:** Claude Sonnet 5.5 (implementing agent) working in `Bandi-Rahul/novaframe-website`
**From:** site audit of https://getnovaframe.in/ on 2026-12-11 (UX, conversion, performance/SEO/accessibility review)
**Read first:** `CLAUDE.md` in the repo root. Its **Hard rules** override anything in this brief. If this brief and `CLAUDE.md` disagree, stop and ask Rahul.

The live site was verified byte-identical (ignoring whitespace) to `site/index.html` at commit `2a7a4e6` on 2026-12-11.

---

## 0. TL;DR

1. Move from one long page to a **small multi-page site (7 pages plus legal and 404)** built with **Astro** (static output), deployed to the same GitHub Pages target.
2. Keep the existing visual design, CSS variables, copy and brand device. This is a restructure plus fixes, **not a redesign**.
3. Fix every code-level audit issue listed in section 5 along the way.
4. **Never invent content.** Wherever real data is missing (city, surnames, email, Instagram, testimonials, work), use a clearly marked placeholder and add it to `OPEN-INPUTS.md`. Don't make it up.
5. Work on a branch and open a PR. **`main` auto-deploys to production; never push to `main`.**

---

## 1. Why multi-page (the decision and its limits)

### Reasons to split
- **Search:** one URL can rank for one topic cluster. Separate pages for Reels/video, websites, pricing and (later) Telugu let each target its own queries ("reels video production for restaurants", "website design for small business Andhra Pradesh"). Google recommends separate URLs per language with hreflang (see `research/notes/Novaframe site industry standard/telugu_seo_i18n.md`).
- **WhatsApp sharing:** the main sales channel is WhatsApp. Rahul or Dhathri need to paste a link that answers one question ("here's our pricing", "here's who we are"). With one page, every link lands on the hero.
- **Legal and trust:** a privacy policy and terms need their own URLs. The form collects names and phone numbers, so India's DPDP Act 2023 applies.
- **Proof needs room:** case studies and a work gallery don't fit as more sections on an already ~9,300 px page.
- **Analytics:** page-level traffic shows what buyers actually read before they message.

### Reasons NOT to over-split (equally important)
- **The site has no proof yet.** A `/work/` or `/blog/` page with one or zero items looks worse than no page. **Do not ship empty pages.**
- **No town or city doorway pages** ("Reels in Guntur", "Reels in Nellore", and so on) that only swap the place name. That is a Google spam-policy violation. Town pages only come later, each with real local work.
- **Don't create a blog** in this pass.
- **Don't publish `/te/`** until a native Telugu speaker has reviewed the copy (CLAUDE.md open item 1). Build the template only.

### Target information architecture

| URL | Status in this pass | Purpose | Main CTA |
|---|---|---|---|
| `/` | Build | Funnel and summary: hero, proof strip (when it exists), services summary, packages teaser, process (short), team teaser, top-5 FAQ, CTA | Free sample Reel |
| `/services/` | Build | Hub: four service groups, with short sections for social-media-and-ads and brand-and-strategy | Free sample Reel |
| `/services/reels-and-video/` | Build | Main product page: what's included, monthly process, languages, sample (when it exists), FAQ | Free sample Reel |
| `/services/websites/` | Build | Digital Presence package in depth: what's included, hosting and care, timeline placeholder, FAQ | Ask about a website |
| `/pricing/` | Build | All three packages, "what changes the price", payment terms, ownership, launch offer, pricing FAQ | Package-specific buttons |
| `/about/` | Build | Team with full bios, why Novaframe exists, where based, vision and mission, the intro Reel storyboard (moved from home) | Talk to us |
| `/contact/` | Build | Form, WhatsApp, email, Instagram, service area, response-time promise, what happens next | Send |
| `/privacy/` | Build (template with placeholders) | DPDP-aligned privacy notice | n/a |
| `/terms/` | Build (template with placeholders) | Service terms already stated on the site, plus placeholders | n/a |
| `/404.html` | Build | Branded not-found page with links to home and contact, and the WhatsApp button | Home |
| `/work/` | **Template only. Generated only when the `work` collection has 3 or more real entries** | Gallery of Reels and sites, each labelled (client, town, or "sample / self-initiated") | Free sample Reel |
| `/te/` | **Template only, not linked, `noindex`, excluded from sitemap** until Telugu review | Telugu homepage | n/a |
| `/blog/`, town pages, industry pages | **Do not build** | Later, only with real content | n/a |

**Main navigation:** Services · Pricing · About · Contact, plus a header button "Free sample Reel". Add "Work" only once `/work/` exists. Remove "Our first Reel" from navigation entirely.

**Footer:** all pages above, plus Privacy, Terms, WhatsApp, Instagram and email (hide rows whose value is empty rather than printing "Coming soon"), the base city, and © year.

---

## 2. Tech decision: Astro (static)

Why Astro rather than hand-copying HTML into several files:
- Shared `Layout`, `Header`, `Footer`, `Seo` and `CTA` components mean one source of truth for navigation and meta tags. Copy-pasted headers across 9 HTML files will drift.
- It outputs zero JavaScript by default, so the current performance profile is kept.
- `astro:assets` handles image resizing and AVIF/WebP for team photos and future work thumbnails.
- `@astrojs/sitemap` generates the sitemap automatically.
- Content collections suit `work`, `team` and `faq` data, so future case studies are just markdown files.
- There's an official GitHub Pages action.

Constraints:
- Static output only (`output: 'static'`). No SSR, no adapters, no server.
- Add no frameworks (no React, Vue or Svelte), no Tailwind and no UI kits. Port the existing hand-written CSS as-is into `src/styles/global.css`, then split it per component only where that is obviously cleaner.
- Use plain inline `<script>` blocks in components for the small amount of JS: the team carousel, the form, and `CONFIG`-driven contact rows.
- Use the latest stable Astro and pin versions in `package.json`. Commit `package-lock.json`.
- Use Node 22 LTS, which is what Rahul has locally (v22.18.0).

Suggested layout:

```
astro.config.mjs        site: 'https://getnovaframe.in', trailingSlash: 'always', sitemap integration
package.json
public/
  CNAME                 (move from site/CNAME, content unchanged: getnovaframe.in)
  robots.txt            (update Sitemap: line to sitemap-index.xml)
  favicon.svg, favicon.ico, apple-touch-icon.png (180x180)
  og/default.png        (1200x630, generated from logo and brand colours; see 5.13)
src/
  config.ts             single CONFIG: whatsapp, instagram, email, city, formEndpoint, analytics
  styles/global.css
  layouts/Base.astro    <html lang>, Seo, Header, Footer, sticky WhatsApp CTA
  components/Seo.astro  title, description, canonical, og:*, twitter:*, JSON-LD slot
  components/Header.astro, Footer.astro, Cta.astro, Packages.astro, Process.astro,
             TeamRail.astro, Faq.astro, LeadForm.astro, ContactChannels.astro, ReelStoryboard.astro
  content/              config.ts + collections: team (md/json), faq (json), work (md, empty for now)
  assets/team/          hemanth.jpg, dhathri.jpg, rahul.jpg (moved from site/team, processed by astro:assets)
  pages/index.astro, services/index.astro, services/reels-and-video.astro, services/websites.astro,
        pricing.astro, about.astro, contact.astro, privacy.astro, terms.astro, 404.astro,
        work/index.astro (generated only if the collection has 3 or more entries), te/index.astro (noindex)
OPEN-INPUTS.md          every placeholder that needs Rahul's input (see section 6)
```

Delete the old `site/` folder only in the same PR that switches the workflow, so `main` is never left without a deployable source.

### Deploy workflow

Replace `.github/workflows/pages.yml` with a build-then-deploy workflow:
- `actions/checkout@v4`
- `withastro/action` (current major) to install, build and upload `dist/`
- `actions/deploy-pages` (current major)

Keep the existing `permissions`, `concurrency` and `environment` blocks. Add a separate `pull_request` workflow (or job) that only runs `npm ci && npm run build` plus the checks in section 7, so PRs are validated without deploying.

---

## 3. Content mapping: where each current section goes

Source: `site/index.html`.

| Current section (anchor) | Line(s) | New home | Notes |
|---|---|---|---|
| Header and nav | ~312–328 | `Header.astro` | New nav per section 1. |
| Hero (`.hero`) | 332 | `/` | Keep the H1 copy until Rahul approves the rewrite (section 4). Replace the fake `.reelframe` mock (see 5.3). |
| "Not just our work. Our responsibility." and promises and facts | 355 | `/` (promises), `/about/` (facts) | Change `.resp` to an H2 (heading-order fix). |
| What we do (`#what-we-do`) | ~380 | `/services/` in full; 4-item summary on `/` | Trim the keyword-padding tags (see 5.10). |
| Packages (`#services`) | 426 | `/pricing/` in full; compact 3-card teaser on `/` | Add buttons to each card (see 5.6). |
| Where we work (`#area`) | 468 | Merge into `/contact/` and the FAQ | The section is just a heading and one paragraph today; don't carry it over as its own section. |
| Process (`#process`) | ~480 | `/services/reels-and-video/` in full; 3-line version on `/` | |
| Our first Reel (`#first-reel`) | 513 | `/about/` ("How we think about a Reel") | Remove the "Coming soon: watch it here" slot. Show the storyboard as a storyboard. When the video exists, add it via `CONFIG`. |
| Vision and mission | in `#team` | `/about/` | |
| Team (`#team`) | 545 | `/about/` in full; 3 small portraits plus "Meet the team →" on `/` | See 5.8 and 5.9. |
| FAQ (`#faq`) | ~620 | Split by topic: general → `/`, pricing and payment → `/pricing/`, process → `/services/reels-and-video/`, ownership → `/terms/` and `/pricing/` | The two Telugu FAQ answers keep `lang="te"`. **Do not edit Telugu text.** |
| Contact (`#contact`) | 675 | `/contact/`; a short CTA band at the bottom of every page links to it | See 5.5. |
| Footer | 726 | `Footer.astro` | |
| JSON-LD | 751 | `Seo.astro` and the per-page slot | See 5.12. |
| Script (`CONFIG`, carousel, form) | 753+ | `src/config.ts`, `TeamRail.astro`, `LeadForm.astro` | |

Each page needs a **unique** `<title>` (at most about 60 characters), meta description (at most about 155), canonical URL, `og:title`, `og:description`, `og:url` and `og:image`. Draft them from existing copy. Don't add claims that aren't already on the site.

---

## 4. Copy changes: propose, don't apply

`CLAUDE.md` requires telling the user before wording changes. Put these in the PR description as **proposals**. Apply them only if Rahul approves in the PR thread. English only; **never touch Telugu or Tinglish**.

- **H1 (current):** "Your business is great. Let's make sure people see it."
  **Proposed:** "Reels that bring customers through your door, made in Telugu and filmed at your business."
- **Subheadline (proposed):** "A three-person studio from {CITY}. We script, shoot, edit and post 8 to 12 Reels a month for local businesses across Andhra Pradesh and Telangana. Plans from ₹16,000 a month. You see a free sample on your own business before paying anything."
- **Primary CTA:** "Get my free sample Reel", with the microcopy "We reply on WhatsApp within {RESPONSE_TIME}. No payment, no obligation." `{RESPONSE_TIME}` is a placeholder; don't invent "24 hours".
- **Replace "three friends"** in the hero lede with "a three-person team". It reads as a hobby to someone paying ₹36k a month.
- **Secondary hero button** "See how we'd film your business" currently leads to a script of Novaframe's own unfilmed Reel, which breaks the promise. Rename it to "See how a month works" (linking to `/services/reels-and-video/#process`), or to "See our work" once `/work/` exists.
- **About intro (template):** "We're Hemanth {SURNAME}, Dhathri {SURNAME} and Rahul {SURNAME}, based in {CITY}. …" Leave the braces as visible placeholders in a dev build and list them in `OPEN-INPUTS.md`.

---

## 5. Fix list (from the audit), with acceptance criteria

Severity: C = critical, H = high, M = medium, L = low. "Owner" marks items the agent cannot do; document those in `OPEN-INPUTS.md` and move on.

### 5.1 (C, Owner) `www` certificate error
`www.getnovaframe.in` is a CNAME to `bandi-rahul.github.io`, but HTTPS fails with "certificate hostname does not match" (observed through a corporate proxy on 2026-12-11; re-verify from a normal network).
**Owner action:** in the repo's Settings → Pages, confirm the custom domain is `getnovaframe.in`. GitHub provisions a certificate covering `www` only when the `www` CNAME exists, which it does. If the cert is stale, remove and re-add the custom domain to reissue it, then tick "Enforce HTTPS".
**Agent:** write these steps in `OPEN-INPUTS.md`. Don't touch DNS.

### 5.2 (C) "Coming soon" anywhere visible
Today: the Reel slot, Instagram and email.
**Do:** `ContactChannels` renders only channels that have a value. Remove the Reel "Coming soon" slot (see section 3). The "Our first Reel" nav item is removed.
**Accept:** `grep -ri "coming soon" dist/` returns nothing.

### 5.3 (C, content-blocked) Fake video mock in the hero
`.reelframe` shows "00:03" and an animated progress bar, but nothing plays.
**Do:** build a `HeroMedia` component that, when `CONFIG.heroVideo` is set, renders a muted, looping, `playsinline` `<video>` with a `poster` (`preload="none"`, real controls for pause, respecting `prefers-reduced-motion`). When it isn't set, render a **static** brand-frame graphic with no fake timecode and no progress bar.
**Accept:** no `00:03` string or `.bar` animation in the output while `heroVideo` is empty.

### 5.4 (C, Owner) No base city
**Do:** add `CONFIG.city`, rendered in the hero subheadline, `/about/`, `/contact/`, the footer and JSON-LD `address.addressLocality`. If it's empty, omit those fragments cleanly; never print "{CITY}" in production.

### 5.5 (H) The contact form doesn't capture leads
Today it only composes text for the visitor to copy or send on WhatsApp, so abandoned leads are lost.
**Do:**
- `LeadForm` POSTs to `CONFIG.formEndpoint` with `fetch` when that value is set (provider-agnostic: works with Formspree, Web3Forms or a Google Apps Script URL; **don't create accounts**). Add a honeypot field.
- On success, show a confirmation ("Thanks {name}. We'll message you on WhatsApp within {RESPONSE_TIME}.") **and** still offer the "Open WhatsApp" pre-filled button.
- If `formEndpoint` is empty, fall back to the current compose-and-WhatsApp behaviour unchanged.
- Keep the existing accessible validation (`aria-invalid`, focus on the first error, `role="status"`).
- Make the phone/WhatsApp number **required** when submitting to a backend, since you can't reply otherwise. Keep it optional in fallback mode.
- Add a line under the button: "By sending this you agree to our [privacy notice](/privacy/)."
- Read `?need=` from the URL to pre-select the "What do you need?" option, which the package buttons use (5.6).

**Accept:**
- With the endpoint unset, behaviour is identical to today.
- With a dummy endpoint, `fetch` is called once, and failure shows an error plus the WhatsApp fallback.

### 5.6 (H) Price cards have no buttons
**Do:**
- Each package card gets a button linking to `/contact/?need=` with a sensible value:
  - Starter → Reels
  - Growth → Reels (append "Growth package" to the composed message)
  - Digital Presence → Website
- Mark Growth visually as the featured option. Use no "most popular" label (that would be an invented claim); use "Includes presenter" or no label at all.

### 5.7 (H) No analytics
**Do:** an `Analytics.astro` component, rendered only when `CONFIG.analytics` is set. Support one cookieless provider snippet (Cloudflare Web Analytics or GoatCounter, so no cookie banner is needed). Fire events for WhatsApp link clicks (`a[href^="https://wa.me"]`) and form submit success.
**Don't** add GA4 or the Meta Pixel without Rahul's decision, because they need a consent banner.

### 5.8 (H, Owner) Team identity
**Do:**
- Team data lives in the `team` collection with fields `name`, `surname` (optional), `role`, `bio`, `photo`, `links` (optional).
- Render the full name if a surname exists.
- `/about/` shows longer bios. Use existing bios; leave a `{EXPERIENCE}` placeholder slot that's hidden when empty.

### 5.9 (M) Team photos are inconsistent
Assessment of the three current files in `site/team/`:
- **hemanth.jpg:** good. Even studio-style light, neutral warm wall, full body, sharp. This is the reference standard.
- **dhathri.jpg:** a candid phone snapshot on a street. A parked SUV dominates the right side, and what looks like an office ID lanyard is visible. Softer focus.
- **rahul.jpg:** a night shot with a strong green/yellow colour cast, leaning on a white car with a visible "GT" badge. It reads as a personal Instagram photo. There's a white rectangular artefact on the right edge, around x 615–640 and y 620–740 in the 640×800 file.

Together they look like three unrelated photos, which hurts on a site selling camera work.

**Owner action (preferred):** reshoot all three in Hemanth's setup: same wall, same light, same framing.

**Agent action (interim):**
- Render all three with an identical **head-and-shoulders crop** using `object-position` tuned per photo, so the cars, lanyard and artefact fall outside the frame.
- Apply the same subtle CSS treatment to all three (for example a slight warm `filter`), or leave them untouched if it looks worse. Don't edit the source pixels.
- Use `astro:assets` to output 2 widths in AVIF/WebP with `sizes`.
- Give the photos real `alt` text ("Hemanth, filming and editing"). Currently `alt=""` sits inside an `aria-hidden` wrapper; on `/about/` they're content, not decoration.

### 5.10 (M) Services list padding and an inconsistency
- Trim the tag lists to items the team can actually deliver and price. Keep the four groups, but cut "Startup branding", "Personal branding", "Marketing strategy and consulting" and "Profile optimisation (SMO)" into one line: "Branding and strategy: priced after a short call."
- Inconsistency: the services list includes **Google Ads**, while the FAQ "Who pays for ads?" says "The ad budget goes directly to Meta" and Growth includes only "Basic Meta ads". Change the FAQ to "goes directly to Meta or Google", which matches the pricing note that already says "Meta or Google". Flag this in the PR.

### 5.11 (M) Performance: mobile main content (LCP) at 3.7 s (Lighthouse lab)
Causes: the render-blocking Google Fonts stylesheet (line 21, about 730 ms) and the hero `@keyframes rise` fade-in (line 37), which keeps the LCP text at `opacity:0`.
**Do:**
- Self-host the fonts with `@fontsource/anek-telugu` (600, 700) and `@fontsource/hind-guntur` (400, 600). Split by `unicode-range` so English-only pages don't download Telugu glyphs unless Telugu text is present. Preload only the Latin 700 display face and the Latin 400 body face. Use `font-display: swap` with a metric-matched fallback (`size-adjust`) to keep layout shift under 0.05.
- Remove the opacity animation from the hero H1 and lede. A transform-only entrance on the CTA row is acceptable, or no entrance at all.
- Pause the team carousel's `requestAnimationFrame` loop when the rail is off-screen (`IntersectionObserver`) and when `document.hidden` is true.
- Stop the infinite `.bar` animation; it goes away anyway with 5.3.

**Accept:** Lighthouse mobile (default throttling) on `/`, `/pricing/` and `/about/` scores Performance ≥ 95, LCP ≤ 2.5 s, CLS ≤ 0.05, TBT ≤ 50 ms.

### 5.12 (M) SEO
Each page gets unique title, description, canonical, Open Graph and Twitter tags, and a single H1. The sitemap comes from the integration and excludes `/te/` and `/404`. Update `robots.txt` to point to `sitemap-index.xml`.

JSON-LD:
- **Site-wide:** `Organization` with `name`, `url`, `logo` (absolute URL), `slogan`, `areaServed` (two States), `founder` (names as available), and `sameAs` (only non-empty Instagram/YouTube). Add `contactPoint` with `telephone: "+91 83098 94930"` and `contactType: "sales"`, plus `availableLanguage`.
- **Switch to `LocalBusiness` only when** `CONFIG.city` **and** a real address or service-area decision exist. Google requires `address` for LocalBusiness (see the research note). Don't fake an address.
- **`/pricing/`:** an `OfferCatalog` or `Service` with `Offer` (`priceCurrency` INR, `price` set to the "from" figures, and `priceSpecification` with `minPrice`). Use only prices that are already on the site.
- **No `FAQPage` markup.** `CLAUDE.md` says the FAQ is for visitors, and Google restricted FAQ rich results in 2023.
- **No `Review` or `AggregateRating` markup** until real reviews exist.

Headings: fix the H1 → H3 jump. "Not just our work. Our responsibility." becomes an H2, or wrap the promises under an H2. In the team rail, render the duplicate loop cards **from JS at runtime** instead of in the HTML, so crawlers see each person's H3 once. Keep the seamless loop behaviour. `CLAUDE.md` says not to delete the duplicate cards; this keeps them, just generates them in JS. Mention this explicitly in the PR.

`/te/` template: `<html lang="te">`, `noindex`, no hreflang yet. When it ships later, add reciprocal `hreflang` `en`, `te` and `x-default`.

### 5.13 (M) No social preview image
**Do:**
- Create `public/og/default.png` (1200×630) on brand: ink background, the corner-bracket frame, the word "Novaframe" and "Reels and websites for local businesses in AP and Telangana", in the self-hosted fonts.
- Generate it at build time (for example `satori` plus `@resvg/resvg-js` in a small script), or commit a static PNG produced by a one-off script that you also commit.
- Remove the TODO comment (line 15).
- Add per-page `og:image`, defaulting to this image.

### 5.14 (M) Branded 404
`src/pages/404.astro` produces `404.html`, using the full layout with links to Home, Services, Pricing and Contact and the WhatsApp button. GitHub Pages serves `404.html` automatically.

### 5.15 (M) Legal pages (templates; Owner must confirm)
**`/privacy/`** covers:
- **Data collected:** name, business, town, phone, needs, notes, language. If the analytics provider uses no cookies, say so.
- **Purpose:** to reply to the enquiry and prepare a sample.
- **Where it goes:** the form provider `{FORM_PROVIDER}` and WhatsApp/Meta when the visitor opens WhatsApp.
- **Retention:** `{RETENTION_PERIOD}`.
- **Rights:** access, correction, erasure, withdrawal of consent.
- **Grievance contact:** `{GRIEVANCE_NAME}`, `{GRIEVANCE_EMAIL}`.
- **Last-updated date.**

**`/terms/`** restates only what the site already says:
- payment in advance, and 50/50 for websites
- the client pays ad budgets directly to Meta or Google
- ownership after full payment; Novaframe keeps raw footage and project files, plus the portfolio clause
- extras cost more
- no promise of followers or sales

Placeholders for revision count, turnaround, GST, minimum term and cancellation are taken from `CLAUDE.md` open item 4; **don't invent values**.

Put a visible banner at the top of both pages in dev builds only: "Draft: needs owner/legal review." Remove it from production builds via `import.meta.env.PROD`. The final text is the owner's call.

### 5.16 (L) Accessibility
- Fix gold numbers on paper: `.promises>div::before` (line 135, `#E9A100` on `#F6F1E8` ≈ 1.9:1) and `.steps li::before` (line 206, `--line` fill with an `--edge` stroke). Raise both to at least 3:1. Use ink, `--accent-text`, or a darker marigold that passes, keeping marigold for fills only, as `CLAUDE.md` already says.
- Footer logo: `aria-label="Back to top"` doesn't match the visible "Novaframe" (line 729). Change it to `aria-label="Novaframe home"` and link it to `/`.
- Phone nav: the horizontal scroll clips "Our first R…" with no affordance. With 4 nav items it should fit at 360 px. Verify it, or use a disclosure menu button (`aria-expanded`), not a JS-heavy drawer.
- Reduce the competing calls to action on the first phone screen: hide the header "Free sample Reel" button at or below 820 px when the sticky WhatsApp bar is shown.
- Keep everything that's already good: `:focus-visible`, `prefers-reduced-motion`, the carousel Pause button, form error handling, and `lang="te"` on Telugu paragraphs.

**Accept:** Lighthouse Accessibility = 100 on all built pages, and `axe-core` reports 0 violations.

### 5.17 (L) Icons and housekeeping
- Add `favicon.ico` (32×32), `favicon.svg` (the current inline SVG) and `apple-touch-icon.png` (180×180).
- Remove the `// Fill these in before launch` comment and the TODO from shipped HTML.
- Update `README.md` (new structure, `npm run dev` / `npm run build`, where `CONFIG` lives) and the **Repo layout** and **The site** sections of `CLAUDE.md` to describe the Astro structure. Keep all other `CLAUDE.md` content.

### 5.18 Not in scope
- `design-canvas/`: don't touch it (per `CLAUDE.md`). Mention in the PR that it's now out of step.
- `research/`: no edits except adding this file.
- No new services, prices, team members, clients or claims.

---

## 6. `OPEN-INPUTS.md` (create it at the repo root)

List every placeholder with: what it is, where it's used, and an example of the format. At minimum:

| Key | Needed for |
|---|---|
| `CITY` / base location (and whether to publish a street address or a service area) | hero, about, contact, footer, JSON-LD |
| Surnames (optional) and one-line experience for each person | about, JSON-LD founders |
| Business email (Zoho plan per `CLAUDE.md`) | contact, footer, privacy |
| Instagram handle (and YouTube, if any) | contact, footer, `sameAs` |
| `RESPONSE_TIME` promise | CTA microcopy, form confirmation |
| Form provider and endpoint | lead capture, privacy page |
| Analytics provider and site token | analytics |
| Hero video file or URL and poster image | hero |
| Intro Reel video | about |
| Work items (needs 3 or more to publish `/work/`) | work |
| Revision count, turnaround days, GST wording, minimum term, cancellation | terms, pricing |
| Legal entity name, grievance officer name and email, data retention period | privacy, terms |
| `www` certificate fix steps | see 5.1 |
| Team photo reshoot | see 5.9 |
| Telugu review (blocks `/te/`) | `/te/` |

---

## 7. Verification (must pass before asking for review)

Run locally and in the PR workflow:

1. `npm ci && npm run build` succeeds with no warnings about missing images or broken imports.
2. **Link check:** run `npx linkinator dist --recurse --skip "^(https://wa.me|https://instagram.com|mailto:)"` (or similar) on the built output. Zero broken internal links. Every old anchor from the single page that's shared publicly (`/#contact`, `/#services`, `/#faq`) still resolves: keep `id="contact"` on the home page's CTA band and so on, so old WhatsApp-shared links don't land at the top of a page with no context.
3. **HTML validity:** `npx html-validate "dist/**/*.html"` reports no errors.
4. **Lighthouse (mobile)** on `/`, `/pricing/`, `/about/`, `/contact/`:
   - Performance ≥ 95
   - Accessibility = 100
   - Best Practices = 100
   - SEO = 100
5. **Grep checks on `dist/`:** no `coming soon`, `TODO`, `Fill these in`, `{CITY}`-style braces, `00:03`, `fonts.googleapis.com`.
6. Every HTML page has exactly one `<h1>`, a unique `<title>` and a canonical link (write a tiny Node script and commit it under `scripts/check-pages.mjs`).
7. **Manual checks at 360 px, 390 px, 768 px and 1440 px:**
   - header fits
   - sticky WhatsApp bar shows on phones only
   - form works in both modes (endpoint set and unset)
   - team carousel loops, pauses on hover and focus, and pauses off-screen
   - reduced-motion turns off all animation
8. **Telugu text** is byte-identical to the current `site/index.html` (diff the two `lang="te"` paragraphs and the hero Telugu line).

---

## 8. Process and guardrails

- **Branch:** `rebuild/multipage`. Open a **draft PR** to `main`. Never push to `main`, because pushes to `main` deploy to production. Never force-push.
- **Commit in reviewable steps:**
  1. Astro scaffold plus ported layout, CSS and home (visually identical to today)
  2. new pages and content moves
  3. form, analytics and config
  4. SEO, OG image and JSON-LD
  5. performance and accessibility fixes
  6. workflow switch and removal of `site/`
  7. docs (`README`, `CLAUDE.md`, `OPEN-INPUTS.md`)
- **PR description must include:**
  - the page map
  - before and after Lighthouse numbers
  - the list of copy **proposals** (section 4) awaiting approval
  - the team-rail duplication change
  - the FAQ "Meta or Google" fix
  - a link to `OPEN-INPUTS.md`
  - before/after screenshots of `/` at 390 px and 1440 px
- **Stop and ask Rahul (don't guess)** if:
  - a fix requires inventing content
  - a paid service or account would be needed
  - DNS or GitHub settings would change
  - Telugu text would change
  - the visual design would change noticeably beyond the fixes listed here
- Follow `CLAUDE.md` → **Hard rules** throughout.

---

## Appendix A: audit scorecard (2026-12-11, for context)

Overall **55/100**.

| Category | Score |
|---|---|
| First impression and value proposition | 6 |
| Visual design | 6 |
| Branding | 5 |
| Copywriting | 7 |
| Navigation | 6 |
| Conversion | 5 |
| Trust | 2 |
| Content depth | 5 |
| Mobile | 8 |
| Performance | 7 |
| SEO | 5 |
| Accessibility | 7 |
| Technical hygiene | 4 |

Lighthouse mobile (lab):
- Performance 87, Accessibility 98, Best Practices 100, SEO 100
- FCP 2.4 s, LCP 3.7 s (LCP element `p.lede` in the hero), TBT 0 ms, CLS 0.004
- 113 KiB transferred

The biggest gaps are **proof** (no video, work, testimonials, Instagram, surnames or city) and **lead capture** (the form stores nothing). Code can only prepare the slots for proof; the team has to produce it. The multi-page rebuild makes that proof easier to add and share. It doesn't replace it.

Correction to the original audit: the sticky WhatsApp bar is already phone-only (`@media (max-width:820px)`, line 295). There's no desktop sticky-bar issue.

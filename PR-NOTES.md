# PR notes: multi-page rebuild

Branch `rebuild/multipage`. Not pushed, no PR opened. Production deploys from `main`, so nothing here is live until the owner merges.

## Page map

| URL | Built | Notes |
|---|---|---|
| `/` | yes | Hero, promises, services summary, packages teaser, short process, team teaser, five FAQ, closing call to action. Old anchors `#what-we-do`, `#services`, `#process`, `#team`, `#faq`, `#contact` still exist. |
| `/services/` | yes | Four service groups, trimmed tags, "Branding and strategy: priced after a short call." |
| `/services/reels-and-video/` | yes | Packages, the full month (`#process`), languages, free sample, FAQ |
| `/services/websites/` | yes | Digital Presence, hosting and care, FAQ |
| `/pricing/` | yes | Three packages with buttons, what changes the price, payment and ownership, launch offer, FAQ, OfferCatalog JSON-LD |
| `/about/` | yes | Team rail, vision and mission, facts, where we work, the intro Reel storyboard |
| `/contact/` | yes | Form, channels with values only, what happens next |
| `/privacy/`, `/terms/` | yes | Drafts (see blockers in OPEN-INPUTS.md) |
| `/404.html` | yes | noindex |
| `/work/` | no | Template exists; generated only with 3 or more entries in `src/content/work/` |
| `/te/` | no | Template exists; built in dev only, noindex, excluded from the sitemap |

## Lighthouse (mobile, default throttling, Edge headless, local `astro preview`)

Before is the old single page served locally from `site/` at the base commit (it still loads Google Fonts from the network). The live site scored 87 performance in the audit; the local run is a little kinder.

| Page | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| before: `/` | 93 | 98 | 100 | 100 | 3.1 s | 0 | 0 ms |
| `/` | 98 | 100 | 100 | 100 | 2.1 s | 0.001 | 0 ms |
| `/pricing/` | 100 | 100 | 100 | 100 | 1.5 s | 0 | 0 ms |
| `/about/` | 100 | 100 | 100 | 100 | 1.6 s | 0 | 0 ms |
| `/contact/` | 100 | 100 | 100 | 100 | 1.4 s | 0 | 0 ms |
| `/services/`, `/services/reels-and-video/`, `/services/websites/`, `/privacy/`, `/terms/` | 100 | 100 | 100 | 100 | 1.4 to 1.5 s | 0 | 0 ms |
| `/404.html` | 100 | 100 | 100 | 63 | 1.4 s | 0 | 0 ms |

The 404 page scores 63 on SEO on purpose: it is `noindex` and served with a 404 status. Lighthouse's accessibility category runs axe-core, so 100 means no axe violations on every page; axe-core was not run separately.

## Copy: approved and applied

- Hero lede: "three friends" is now "a three-person team".
- Hero secondary button: "See how a month works", linking to `/services/reels-and-video/#process`.
- The H1 is unchanged.

## Copy proposals awaiting approval (not applied)

- **H1:** "Reels that bring customers through your door, made in Telugu and filmed at your business."
- **Subheadline:** "A three-person studio from {CITY}. We script, shoot, edit and post 8 to 12 Reels a month for local businesses across Andhra Pradesh and Telangana. Plans from ₹16,000 a month. You see a free sample on your own business before paying anything."
- **Primary CTA:** "Get my free sample Reel", with the microcopy "We reply on WhatsApp within {RESPONSE_TIME}. No payment, no obligation." (`{RESPONSE_TIME}` must come from the owner.)
- **Secondary button** becomes "See our work" once `/work/` exists.
- **About intro template:** "We're Hemanth {SURNAME}, Dhathri {SURNAME} and Rahul {SURNAME}, based in {CITY}. …" The page already builds the intro from the team data and city, and shows surnames and city only when they exist.

## Changes the reviewer should know about

- **Team rail duplication:** CLAUDE.md said not to delete the repeated loop cards. They are kept, but created by script at runtime (`aria-hidden`, not created for reduced motion) instead of being in the HTML, so crawlers and screen readers see each person once. The loop also pauses when the rail is off-screen or the tab is hidden.
- **FAQ "Who pays for ads?"** now says "directly to Meta or Google" (the services list and the pricing note already mentioned Google).
- Visible copy that is new but reuses existing wording: page H1s, the closing call to action ("Tell us about your business"), the Reels page sections, the "What happens next" list. No new claims, prices, names or numbers.
- The fake Reel mock in the hero is replaced by a static brand frame with the tagline "Frame your growth."; it becomes a muted looping video when `CONFIG.heroVideo` is set.
- "Coming soon" is gone everywhere. The Reel "Coming soon" slot is removed.
- Numbered markers (`01`, `02` ...) were marigold or pale on paper (about 1.9:1); they are now the accent red. This is a small colour change forced by the accessibility fix.
- The header "Free sample Reel" button is hidden at 820 px and below, where the sticky WhatsApp bar shows.
- The three team photos share one head-and-shoulders crop through CSS (the source pixels are untouched). The source files are 640 px wide, so on large screens they are slightly soft. A reshoot is the real fix.
- `faq` is a TypeScript data file (`src/data/faq.ts`) rather than a content collection, because each page picks specific answers. `team` and `work` are collections.
- `design-canvas/` was not touched and is now out of step with the site.
- `public/CNAME` is the old `site/CNAME` unchanged (`getnovaframe.in` plus the trailing newline).
- Astro 7 is installed (the latest at build time), pinned in `package.json`.

## Checks run locally

`npm run build` (no warnings), `npm run check` (page checks, forbidden strings in `dist/`, Telugu byte-identity against `scripts/telugu-source.json`, html-validate, linkinator with fragment checks), Lighthouse as above, plus headless Edge checks at 360, 390, 768 and 1440 px (no horizontal overflow, nav fits, header button and sticky bar behave), the form in fallback and endpoint modes (success, failure, honeypot, `?need=` and `?package=`), and the team rail (loops, pauses off-screen, no clones for reduced motion).

Not done: before/after screenshots are not committed (after-shots were taken locally and checked by eye), and the Lighthouse run is not part of CI.

## Open inputs

See [OPEN-INPUTS.md](OPEN-INPUTS.md).

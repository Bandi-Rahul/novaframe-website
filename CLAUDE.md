# Novaframe: project context

Read this first. It is a summary of everything decided and built so far, written for an AI coding agent working in this repo (Bandi-Rahul/novaframe-website). When this file and the code disagree, trust the code and tell the user.

## What Novaframe is
A video-first digital marketing agency for local businesses (shops, restaurants, salons, tailors, gyms and similar) in **Andhra Pradesh and Telangana**, India. It makes Reels and short videos, handles posting, and builds simple websites. It is brand new: **no clients, no portfolio, no testimonials yet.**

- Domain: **getnovaframe.in** (bought on GoDaddy; first year was a promotional price, renews at about ₹899 plus GST). Hosting: GitHub Pages, built from the Astro project and deployed from `dist/`.
- Languages: **Telugu, English and Tinglish** (Telugu written in English letters, mixed with English). Customers are mostly mobile-first.
- Brand name is written **Novaframe**. Tagline: **"Frame your growth."** Second line: **"Not just our work. Our responsibility."** ("Get in the frame." was considered and not adopted.)

## Vision and mission

- **Vision:** To be the most trusted creative growth partner for local businesses, starting in Andhra Pradesh and Telangana and growing across India, helping every great business get seen.
- **Mission:** We help local businesses grow through honest, high-quality videos, websites and digital marketing, delivered by one friendly team that shares real numbers every month.

## Team (three people)
- **Hemanth**: filming, editing and creative direction, editing templates, delivery timelines.
- **Dhathri**: marketing lead; presenter on camera and scriptwriter; usually the first point of contact.
- **Rahul**: websites and tech (also the repo owner).

Joshua was on the team and was removed on request (2026-11-29); he now appears nowhere on the site. Rohith was added once and then removed too. Do not add either back unless asked.


## Offer (as shown on the site)
- **Starter Content**: from ₹16,000/month. 8 short videos (Reels and Shorts), scripting, shooting, editing, captions, posting, monthly summary.
- **Growth**: from ₹36,000/month. 12 short videos with Dhathri presenting where it fits, content calendar, Instagram and YouTube posting, basic Meta ads management, monthly report.
- **Digital Presence**: from ₹24,000 one time. 4 to 5 page mobile-friendly website, WhatsApp button, Google Maps, basic SEO and Google Business Profile setup. Optional hosting and care from ₹1,000/month.
- Launch offer: 50% off the first month for the first few clients, in return for an honest testimonial and permission to show the work.
- Rules stated on the site: extra videos, added revisions and on-location shoots cost extra; Meta ad budget is paid by the client directly to Meta; monthly packages paid in advance; websites 50% upfront and 50% on delivery; the client owns finished videos and the website after full payment, Novaframe keeps raw footage and project files and may show the work in its portfolio unless told otherwise in writing; **no promise of followers or sales**, monthly numbers are shared instead.
- Process: one shoot day a month (batch filming, 8 to 12 videos). Week 1 shoot, week 2 edit, week 3 revise and post, week 4 report.
- Revision count, turnaround days and the GST note are still **placeholders** on the site. Do not invent values.

## Repo layout
- Astro static site (Node 22). `npm run dev` to work, `npm run build` to build into `dist/`, `npm run check` to run the checks after a build.
- `src/config.ts`: the one `CONFIG` (WhatsApp, Instagram, email, city, response time, form endpoint, analytics, hero video, legal and terms placeholders). Empty values hide whatever depends on them in production builds and show as `{PLACEHOLDERS}` in dev.
- `src/pages/`: `/`, `/services/`, `/services/reels-and-video/`, `/services/websites/`, `/pricing/`, `/about/`, `/contact/`, `/privacy/`, `/terms/`, `404`. `work/` is generated only when the `work` collection has 3 or more entries; `te/` only exists in dev builds until a native Telugu speaker has reviewed the copy.
- `src/layouts/Base.astro`, `src/components/` (Header, Footer, Seo, Packages, Process, TeamRail, LeadForm and so on), `src/styles/global.css` (the original hand-written CSS), `src/data/faq.ts`, `src/content/` (team and work collections), `src/assets/team/` (team portraits; number plates in the originals were blurred before they were saved here; keep the unblurred originals out of the repo).
- `public/`: `CNAME` (getnovaframe.in), `robots.txt`, favicons, `logo.png`, `og/default.png` (made by `scripts/make-assets.mjs`). The sitemap is generated at build.
- `scripts/`: `check-pages.mjs`, `check-grep.mjs`, `check-telugu.mjs` (with `telugu-source.json`, the original Telugu strings) used by `npm run check` and the PR workflow.
- `OPEN-INPUTS.md`: every placeholder that needs the owner's input. `PR-NOTES.md`: notes from the multi-page rebuild.
- `.github/workflows/pages.yml`: builds with Astro and deploys `dist/` to GitHub Pages on pushes to main. `pr-check.yml` builds and checks every pull request without deploying.
- `design-canvas/project/`: source of the same site as a Claude design canvas (`Main.dc.html`, `canvas.json`). It has an English / Tinglish / Telugu switch on the Reel script that the plain site does not. Edit only when asked, and keep it in step with the site.
- `research/`: benchmark reports and the notes behind them.
- Not in the repo: the voiceover scripts (markdown), a teammate's voiceover PDF and storyboard image, and the old task instruction files were moved on 2026-11-29 to a folder called novaframe-removed-files in Rahul's user folder on his machine. Nothing in git holds them.

## The site (Astro, multi-page)
Pages: home (hero, promises, services summary, packages teaser, short process, team teaser, five FAQ, closing call to action), Services (hub), Reels and video (what is included, the full month, languages, FAQ), Websites, Pricing (all three packages, payment, ownership, launch offer, FAQ), About (team, vision and mission, facts, where we work, the intro Reel storyboard), Contact (form and channels), Privacy, Terms, 404. Navigation: Services, Pricing, About, Contact and a "Free sample Reel" button. The home page keeps the old anchors (`#what-we-do`, `#services`, `#process`, `#team`, `#faq`, `#contact`) so shared links still land somewhere sensible.

- **Look:** a small film studio feel. Warm paper (#F6F1E8), near-black ink (#17130E), marigold accent (#E9A100, fills only) and kumkum red (#B3261E) for the rare accent text. Light theme only. Fonts: Anek Telugu (headings) and Hind Guntur (body), self-hosted through Fontsource and split by unicode-range so English pages do not download Telugu glyphs. All colours are CSS variables at the top of `src/styles/global.css`. The logo's corner brackets (`.framed`) are the one brand device, used on the hero frame and the team portraits. Two dark bands: the Reel storyboard and the footer. Rules and whitespace instead of bordered cards. A blue-accent palette is an option if the blue logo is kept.
- **Logo:** four corner brackets around a four-point blue star, then the word Novaframe. Logo files (SVG and PNG, light and dark, icon and full logo) were made and sent separately; they are not necessarily in this repo.
- **Team section:** three people (Hemanth, Dhathri, Rahul) with photos on /about/, from the `team` collection; a horizontal strip that scrolls by itself and loops from the last person back to the first, with previous, next and pause buttons. It pauses on hover or focus, when it is off-screen and when the tab is hidden. The repeated loop cards (class `dup`, `aria-hidden`) are created by the script at runtime, so each person appears once in the HTML; keep the loop. Reduced-motion users get a normal swipeable row. All three portraits share one head-and-shoulders crop (per-person `zoom`, `ox`, `oy` in the team files) until the photos are reshot.
- **Contact:** `src/config.ts` holds `CONFIG`. `whatsapp` is set (WhatsApp links and the sticky mobile button use it); `instagram`, `email`, `city`, `responseTime`, `formEndpoint` and analytics are **empty on purpose** until real ones exist, and anything that depends on an empty value is left out of the page. With no `formEndpoint` the form only composes a message the visitor copies or sends on WhatsApp and nothing is stored or sent by the site; with one, it POSTs there (honeypot, phone required) and still offers the WhatsApp button.
- **Reel section:** on /about/, a storyboard of the intro Reel, 30 seconds and six beats built around the idea that every business starts as a blank frame. There is no placeholder slot; set `CONFIG.introReel` when the video exists.
- **SEO:** a unique title, description, canonical and Open Graph tags per page; the sitemap is generated (`sitemap-index.xml`); Organization JSON-LD with areaServed Andhra Pradesh and Telangana on every page, plus Service and OfferCatalog data on the service and pricing pages. FAQ is kept for visitors, not for Google rich results (no FAQPage markup).
- Telugu appears in the hero and two FAQ answers, as well as in the design canvas Reel switch. The separate language card was removed on 2026-11-29.

## Voiceover scripts (version 3)
Five scripts in English, Tinglish and Telugu: Main launch Reel (30s), Scroll stopper (20s), The three-second test (20s), Founder voice (30s), Brand film (60s). They lead with one concrete image, one idea each, and end with the free sample Reel and "Frame your growth." Script 1 has swappable opening lines for restaurant, boutique, salon, gym and any business (English and Tinglish only; Telugu hooks still need writing). Word and PDF versions were produced separately; the markdown copy is no longer in the repo (see the backup note under Repo layout).

## Research findings that shaped decisions (summary)
- Page structure, pricing display, process and tone already match or beat the Indian agency sites sampled. The real gaps are **proof of work and the contact path**, not layout.
- A brand-new agency should be honest: no invented clients, numbers or reviews. A free sample Reel, a clear process and a real contact path stand in for a portfolio until there are real clients.
- Show prices; limit form fields; make WhatsApp the main contact route for Indian mobile users; keep tap targets at least 44px; keep page weight small (Telugu web fonts are heavy, so limit weights).
- Google recommends a separate URL per language with hreflang. The single page can only rank on its English text. Separate /te/ and /en/ pages are a later step.
- Evidence gaps: no India-specific WhatsApp conversion study, no Telugu-specific search data, and no local Vizag, Vijayawada or Hyderabad agency homepage could be opened. Treat those parts as judgement, not fact.
- Doctors and clinics have advertising rules in India. Keep clinics out of examples and check the rules before taking one on.

## Hard rules
- **Never invent** client names, testimonials, case studies, results, follower counts, prices, addresses or contact details. Keep placeholders as placeholders.
- **Never promise** followers or sales anywhere on the site or in scripts.
- **Don't change Telugu or Tinglish wording** without telling the user. It was written by an AI and has not been reviewed by a native Telugu speaker.
- Never commit passwords, tokens or API keys. This repo is public. The WhatsApp number on the site is meant to be public.
- Keep changes small; explain each in plain language; show the diff before committing or pushing; never force-push.

## Open items (not done yet)
1. A native Telugu speaker must review all Telugu and Tinglish copy, and Telugu versions of the alternative opening lines still need writing.
2. Instagram handle and a working business email. Plan was Zoho Mail's free plan (web access only, up to five users, one domain) with records added in GoDaddy DNS; not confirmed as done.
3. Real photos of the team, and real footage: the intro Reel and one or two labelled sample pieces.
4. Revision count, turnaround days, GST wording, minimum term and cancellation terms.
5. Domain: GoDaddy showed a payment-profile warning and auto-renew off. Add a card that supports recurring payments and turn auto-renew on before the first renewal (late November 2027).
6. Check the name Novaframe on the IP India trademark search, and check that the Instagram and YouTube handles are available.
7. The published design canvas (a separate Claude artifact) was not republished after the latest changes and may be out of date.
8. Later: separate Telugu and English pages, a Google Business Profile, real client reviews, and real video in the hero and Reel slot.
9. The team's original startup plan document may mention a founders' meeting and equity items that were removed elsewhere; it was not fully reconciled.

## Working with the owner
Rahul is a developer and the technical person on the team. He has a GitHub account (Bandi-Rahul) and works in VS Code. Explain decisions briefly, say plainly what is verified and what is not, and ask before anything that costs money, touches DNS, or publishes something.

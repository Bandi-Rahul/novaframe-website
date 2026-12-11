# Open inputs

Everything below needs a decision or a value from the owner. Nothing here is invented: until a value exists, the page leaves the dependent text out of production builds (in `npm run dev` it shows as `{KEY}`). Values go in `src/config.ts` unless stated.

| Key | Needed for | Where it is used | Example format |
|---|---|---|---|
| `city` (base location, and whether to publish a street address or only a service area) | Hero line, About intro, Contact channels, footer, JSON-LD `address.addressLocality` | `CONFIG.city` | `"Guntur"` |
| Surnames, and a one-line experience for each person | About, JSON-LD `founder` | `src/content/team/*.json`: `surname`, `experience` | `"surname": "Kumar"`, `"experience": "Six years filming weddings and brand films."` |
| Business email (Zoho free plan per CLAUDE.md) | Contact, footer, privacy notice, JSON-LD | `CONFIG.email` | `"hello@getnovaframe.in"` |
| Instagram handle (and YouTube, if any) | Contact, footer, JSON-LD `sameAs` | `CONFIG.instagram` | `"novaframe.in"` |
| `responseTime` promise | Contact "What happens next", form confirmation | `CONFIG.responseTime` | `"2 hours on working days"` |
| Form provider and endpoint | Lead capture; the privacy notice mentions the provider | `CONFIG.formEndpoint`, `CONFIG.legal.formProvider` | `"https://formspree.io/f/xxxxxxx"`, `"Formspree"` |
| Analytics provider and token (cookieless: Cloudflare Web Analytics or GoatCounter) | Page views, WhatsApp click and form-success events (events work with GoatCounter) | `CONFIG.analytics` | `{ provider: 'goatcounter', token: 'novaframe' }` |
| Hero video file or URL, and poster image | Hero (replaces the static brand frame) | `CONFIG.heroVideo`, `CONFIG.heroPoster` | `"/media/hero.mp4"`, `"/media/hero.jpg"` (put files in `public/media/`) |
| Intro Reel video | About, under "How we think about a Reel" | `CONFIG.introReel`, `CONFIG.introReelPoster` | `"/media/intro.mp4"` |
| Work items (3 or more to publish `/work/`) | `/work/` gallery | `src/content/work/*.md` with `title`, `label` ("client", town, or "sample / self-initiated"), `kind`, `thumbnail`, `alt` | one Markdown file per piece |
| Revision count, turnaround days, website timeline, GST wording, minimum term, cancellation | Terms, website page | `CONFIG.terms` | `revisions: "2 rounds per video"` |
| Legal entity name, grievance officer name and email, data retention period | Privacy notice | `CONFIG.legal` | `retentionPeriod: "Two years after your last message, then deleted."` |
| Legal review of `/privacy/` and `/terms/` | Both pages are drafts; the "Draft: needs owner/legal review" banner shows only in dev builds, so production shows no draft marker | review the text | n/a |
| Team photo reshoot | About, home | Replace `src/assets/team/*.jpg` and reset `zoom`, `ox`, `oy` in `src/content/team/*.json` | Same wall, same light, same framing as Hemanth's photo |
| Telugu review by a native speaker | Blocks the `/te/` page and any new Telugu copy | n/a | `/te/` template exists but is built only in dev |

## Owner-only actions (an agent must not do these)

### `www` certificate error (audit 5.1)
`www.getnovaframe.in` is a CNAME to `bandi-rahul.github.io`, but HTTPS failed with "certificate hostname does not match" when observed through a corporate proxy on 2026-12-11. Re-check from a normal network first. If it still fails:

1. In the repo, open Settings, then Pages.
2. Confirm the custom domain is `getnovaframe.in` (this repo's `public/CNAME` also says so).
3. If the certificate is stale, remove the custom domain, save, add it again and wait for the certificate to be issued.
4. Tick "Enforce HTTPS".

Do not change DNS for this.

### Domain renewal and handles
See CLAUDE.md open items 5 and 6 (auto-renew, trademark search, Instagram and YouTube handle availability).

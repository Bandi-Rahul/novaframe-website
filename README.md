# Novaframe website

Video-first marketing agency for local businesses in Andhra Pradesh and Telangana (Telugu, English, Tinglish).

- Built with [Astro](https://astro.build) (static output, Node 22). `npm install`, then `npm run dev` to work on it and `npm run build` to build into `dist/`. `npm run check` runs the post-build checks (page structure, forbidden strings, Telugu byte-identity, HTML validity, links).
- `src/config.ts` is the one `CONFIG`: WhatsApp number, Instagram handle, email, city, response time, form endpoint, analytics, hero video and the legal placeholders. Empty values hide whatever depends on them. See `OPEN-INPUTS.md` for what still needs filling in.
- Pages live in `src/pages/`, shared pieces in `src/layouts/` and `src/components/`, team data in `src/content/team/`, styles in `src/styles/global.css`, static files (CNAME, robots.txt, icons, social image) in `public/`.
- Pushes to `main` build and deploy `dist/` to GitHub Pages (custom domain getnovaframe.in). Pull requests are built and checked only.
- `design-canvas/project/` holds the design canvas source (Main.dc.html and canvas.json), the Telugu/Tinglish version.
- `research/` holds the benchmark reports and the notes behind them.

Open items: real contact details, founder photos, intro Reel footage, GST/registration details, and a native Telugu review of all Telugu and Tinglish copy.

# Blog management guide

The portfolio uses Next.js 16, static HTML export, Markdown articles, and your existing light/dark themes. No server or DB is required.

## Run locally

Use Node.js 22+ (Node 24 used for development). From the project directory:

```bash
npm ci
npm run dev
```

Visit http://localhost:3000 and http://localhost:3000/blog/. Set the public EmailJS fields in your own .env.local using .env.example to enable the existing contact form. Do not commit secrets.

## Content
- Day 00 — Before We Enter the Factory is included in the public blog with the supplied Medium URL.
- Its original publication date was not supplied, so the UI and structured data omit that date rather than invent one. Edit `content/blog/articles/inside-the-smart-factory/day-00.md` to fill `publishedAt` when confirmed.
- Days 01–30 are in `private-drafts/inside-the-smart-factory/day-XX/`. Each folder contains Markdown and original images. The directory is gitignored and is never read by the production application.
- Edit `content/blog/categories.json` and `content/blog/series.json` to manage categories/series.
- Original article images and references are preserved in the Markdown. The separately supplied Smart Factory illustration is the featured series cover, compressed to WebP for the website. The title, subtitle and article cover are rendered by the shared article header rather than repeating them in the Markdown body.

## Create and publish
```bash
npm run blog:new
# Review Markdown and place images in the generated draft's images folder.
npm run blog:publish -- private-drafts/inside-the-smart-factory/day-01/day-01.md YYYY-MM-DD
npm run blog:validate
npm run dev
```
Replace YYYY-MM-DD with the intended date. The CLI copies the article and assets into the deployable source tree, retains the private draft, and validates the result; it does **not** publish to GitHub or Medium. Dates are evaluated at UTC midnight. Future dates are handled as scheduled; the site needs a rebuild to expose them. A daily rebuild and manual dispatch are configured in the GitHub workflow. Keep sensitive content outside a public Git repository even if not yet deployed.

For Markdown, use H2/H3 headings, relative-free public image paths such as `/blog/inside-the-smart-factory/day-01/00_Cover.png`, italic captions on a separate paragraph, tables, fenced code, and blockquotes for callouts. The renderer ignores raw HTML. Put image files in the relevant draft images directory. Change category, tags, series position, and status in YAML frontmatter. A standalone post uses null for series and seriesOrder. The validator checks slugs, categories, series, positions, dates and asset references.

## Medium
1. For new content, publish to the portfolio first (push to GitHub yourself after review).
2. Import the portfolio URL in Medium's web story editor; review formatting, captions and images.
3. Publish in Medium, then add its exact URL under `mediumUrl` and commit the metadata.
4. Keep `canonicalSource: "portfolio"` for portfolio-first articles, or `"medium"` for originally published Medium posts.
5. Apply corrections to both versions manually; no API token or automatic two-way sync is used.

Medium-original articles may appear in the portfolio but point to Medium as their canonical source, so they are excluded from the portfolio sitemap. The supplied Day 00 URL has been normalized by removing its share tracking parameter.

## Production build and preview
GitHub Pages uses the /my-portfolio base path and trailing-slash index.html routes. Linux/macOS:
```bash
NEXT_PUBLIC_BASE_PATH=/my-portfolio NEXT_PUBLIC_SITE_URL=https://aneeshkishor012.github.io/my-portfolio npm run build
npm run blog:verify-export
npm run preview
```
PowerShell:
```powershell
$env:NEXT_PUBLIC_BASE_PATH="/my-portfolio"
$env:NEXT_PUBLIC_SITE_URL="https://aneeshkishor012.github.io/my-portfolio"
npm run build
npm run blog:verify-export
npm run preview
```
Open http://127.0.0.1:4173/my-portfolio/. For root-path preview build without the base path and set NEXT_PUBLIC_BASE_PATH="" for preview and validation. `npm run start` serves the static export (not a Next.js server). The export verifier checks local links and assets, and removes article-only assets of hidden content.

## Tests
```bash
npm run blog:validate
npm run test:content
npm test
npm run lint
npm run typecheck
npx playwright install chromium
# After the production build with /my-portfolio base path:
npm run test:e2e
```
The Playwright config can optionally use a local browser via PLAYWRIGHT_CHROMIUM_EXECUTABLE. Lighthouse and real-user performance measurements should be checked after deployment. Real contact-form transmission needs your own EmailJS credentials.

## Deployment
Commit the updated source, including the lockfile. The existing master workflow still uses GitHub Pages and now validates content, generates route types, verifies static output, and supports manual/daily scheduled rebuilds. Review the workflow before pushing. Configure GitHub Pages to serve the gh-pages branch as before. The archive itself has not deployed anything. Submit /my-portfolio/sitemap.xml in Search Console. A project-subdirectory robots.txt is not the host root; manage the root robots.txt separately if you control it.

Set `featured: true` on a series to prioritize it on the homepage and blog listing. To feature a standalone article instead, set featured false on series and true in that article's frontmatter. Only published items are eligible.

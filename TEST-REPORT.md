# Portfolio blog — Release test report

Date: 24 December 2026

## Automated checks

| Check | Result |
| --- | --- |
| ESLint | Passed |
| Next.js route generation and TypeScript | Passed |
| Content validation | Passed: 1 published article, 7 categories, 1 series |
| Node content tests | 4/4 passed |
| Jest unit tests | 4/4 passed |
| Playwright desktop Chromium | 3/3 passed |
| Playwright mobile Chromium | 3/3 passed |
| Production static export | Passed |
| Export verification | 4 public pages, local asset and hidden-content checks passed |

Browser coverage: homepage-to-blog navigation, search, category and series filtering,
article and series navigation, Medium URL, deep links, responsive layout, theme switching,
images, and automated axe checks of the listing and article in light and dark mode.
Content tests check hidden drafts, scheduled publication gating, asset references,
and validation of slugs and Medium metadata.

## Local Lighthouse lab check

The production blog listing was tested locally with the mobile Lighthouse settings:

| Metric | Result |
| --- | --- |
| Performance | 92/100 |
| Accessibility | 100/100 |
| Best practices | 100/100 |
| SEO | 100/100 |
| Largest Contentful Paint | 3.0 s |
| Cumulative Layout Shift | 0 |
| Total Blocking Time | 170 ms |

These are local lab measurements, not production field data or a guarantee of complete
WCAG compliance. INP was not measured; repeat performance checks after deployment.
Screenshots are in `docs/previews/`.

## Release notes and limitations

- Day 00 is public; Days 01–30 remain private drafts, outside the deployable content.
- The supplied Medium link is configured without its share-tracking query parameter.
  No publication date was provided, so the article date is omitted until confirmed.
- The existing EmailJS contact form requires the owner's configuration; actual delivery
  was not tested.
- No live deployment, Git push, or Medium publishing was performed. GitHub Pages
  behavior was tested using the production static export and project base path locally.
- Dependencies, build output, caches and private environment files are excluded
  from delivery. Use `npm ci` and the included guides to run/build.

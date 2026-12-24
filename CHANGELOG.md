# Blog integration

- Added a homepage blog preview after Projects and before Contact; added navigation into the blog and back to portfolio anchors.
- Added article listing, search, category filtering, sorting, URL state, and load-more.
- Added static article and series routes, reading indicator, collapsible/sticky table of contents, article metadata, inline original figures, copy/share controls, previous/next published article and related articles.
- Added Markdown content validation, local authoring/publishing commands, private draft isolation, static export validation and scheduled rebuild.
- Integrated the known published Day 00 and the provided Medium link. Preserved the rest of the 30-day series as local private drafts; unknown original publication date intentionally remains unset.
- Added metadata, BlogPosting and breadcrumb JSON-LD, canonical links, sitemap and robots output.
- Fixed base-path references for the existing resume and hero illustration, enabled directory-style static routes, and corrected pre-existing lint issues in active and legacy components (typing, escaping, accessible links, deterministic visual positions).
- Added unit/content and desktop/mobile browser/accessibility tests. No live repository or deployment changes were made.

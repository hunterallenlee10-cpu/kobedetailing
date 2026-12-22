# Kobe's Details: concept site

A front-end demo for a drop-off car detailer in Lexington Park, MD. Next.js, React, TypeScript, Tailwind CSS.
No backend, no database, no keys.

```bash
npm install
```

```bash
npm run dev
```

## Put it on Vercel
1. In Vercel, choose Add New, Project, and import this repository.
2. Name the project `kobes-details-concept`. Leave every other setting alone.
3. Add no environment variables. With none set, it runs in demo mode and stays out of search.

## Two modes
| | Demo (default) | Live |
|---|---|---|
| `NEXT_PUBLIC_SITE_MODE` | unset or `demo` | `live` |
| Search engines | told to stay away | allowed |
| Sitemap and `llms.txt` | none | both |
| DRAFT items | allowed | the build stops |

Going live is a checklist: see `SEO-LAUNCH.md`.

## Checks
- `npm run check` tests the last build against the site rules
- `npm run schema` validates structured data against schema.org
- `npm run lh` runs Lighthouse against a running `npm start`
- `npm run shots` takes screenshots of a running server

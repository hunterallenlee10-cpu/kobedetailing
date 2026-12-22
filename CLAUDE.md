# Kobe's Details: concept site

Front-end-only demo site for a drop-off car detailer in Lexington Park, MD.
Built by Lee Enterprises Unlimited. Four pages: `/`, `/interior-detailing`, `/exterior-detailing`, `/contact`.

@AGENTS.md

**Re-read the matching part of `BUILD-SPEC.md` at the start of each phase.** That file is kept
on disk only (it is git-ignored because this repository is public). If it is missing, ask Hunter for it.

## Stack
Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4 (tokens in `@theme`, `app/globals.css`),
`motion` (hero signature and "Point it out" only), `lucide-react`. No backend, no keys.

## Commands
- `npm run dev` / `npm run build` / `npm start`
- `npm run check` reads the last build and tests the site rules. Run after every phase.
- `npm run lint`, `npm run typecheck`
- `npm run shots` screenshots every page at 1440 and 375 (server must be running)
- `npm run lh` runs Lighthouse against a running production server

## Rules that never bend
- Facts come from `lib/business.ts` only. Invent nothing. Unconfirmed facts carry a `// DRAFT` comment.
- Photos: only the ones in `public/images/photos/`. No stock, no AI images, never past native width.
- Photos 13 and 14 are different wheels. Never pair them as a before and after.
- Privacy: no age, surname, face, street, house or garage, in copy, alt text, metadata or photos.
- It is drop-off by appointment. Never claim a mobile service.
- No em dashes or double hyphens in copy. Plain, short, warm. American spelling.
- Gold text never sits on a light section.
- Nothing says a request was sent. The visitor sends the text.
- One `<h1>` per page. Buttons open things, links go places.
- No file over 500 lines.
- Demo mode stays noindex. Live mode is local only until Hunter launches it. The DRAFT guard stays on.
- Footer credit reads exactly: Built and operated by Lee Enterprises Unlimited.

# S3tek Elevate — Next.js site

A rebuilt S3tek Elevate site using Next.js App Router, React, CSS and Framer Motion.

## Run

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Contact form

`/api/contact` validates the form. Add `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL` to `.env.local` to send enquiries through Resend. Without the key, submissions are logged server-side for development.

## SEO / AEO

- Next.js Metadata API
- Open Graph metadata
- canonical-ready `metadataBase`
- `robots.txt` via `app/robots.ts`
- dynamic `sitemap.xml` via `app/sitemap.ts`
- Organization JSON-LD
- FAQPage JSON-LD on the homepage
- semantic H1/H2 structure and crawlable internal links
- responsive PC/mobile layouts

## Visual direction

Deep-space hero, restrained glass navigation, thin borders, high-contrast typography, subtle motion, editorial imagery and minimal copy. The visual system is intentionally quiet: the work should do the explaining.

Replace the temporary Unsplash case-study images in `app/page.tsx` and `app/work/page.tsx` with S3tek Elevate client photography when available.

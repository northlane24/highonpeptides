# HighOnPeptides — directory launch build

A Next.js 14 App Router website for the HighOnPeptides global business directory.

## Included

- Responsive homepage and directory search/filter experience.
- Public company profile pages for published businesses.
- Business submission and contact forms connected to Supabase server-side routes.
- Listing standards, about, claim-listing, sponsorship, privacy and terms pages.
- SEO metadata, robots and sitemap routes.
- Supabase schema for businesses, submissions, claims, reports, sponsorship enquiries and contact messages.

## Required Vercel environment variables

Set these in Vercel Project Settings → Environment Variables for Production, Preview and Development:

- `NEXT_PUBLIC_SUPABASE_URL` — the Supabase project URL, e.g. `https://your-project.supabase.co` (do not include `/rest/v1/`).
- `SUPABASE_SERVICE_ROLE_KEY` — Supabase service-role secret. Server-side only; never expose it in browser code or commit it to Git.
- `NEXT_PUBLIC_SITE_URL` — canonical public website URL, e.g. `https://highonpeptides.com`.

`NEXT_PUBLIC_SUPABASE_ANON_KEY` is not currently required by this build.

After changing environment variables, trigger a fresh Vercel deployment for the changes to take effect.

## Supabase setup

The schema was designed for a new project. The six tables should exist: `businesses`, `listing_submissions`, `listing_claims`, `listing_reports`, `sponsorship_enquiries`, and `contact_messages`. Public reads are limited to published businesses. Public form writes are performed by server-side API routes using the service-role key.

## Local development

```bash
npm install
npm run dev
```

Run a production build with `npm run build` and a TypeScript check with `npm run typecheck`.

## Publishing listings

Submissions are stored as `pending` in `listing_submissions`. There is no public admin dashboard in this MVP. Review each submission manually in Supabase. For an approved business, create a `businesses` row with a unique URL-safe slug, `status='published'`, an accurate `verification_status`, and correct region/category data. The directory only displays published rows.

## Important launch limitations

- Claim-listing and sponsorship pages currently route enquiries through the general contact form; they do not yet implement dedicated claim or sponsorship database workflows.
- There is no admin dashboard, owner login, automated email delivery, payment/checkout, CAPTCHA or robust rate limiting.
- Basic server-side field and request-size validation is included, but it is not a substitute for bot protection and rate limiting. Keep submissions under manual review and monitor Supabase.
- Do not treat payment or sponsorship as verification. Verification labels should reflect checks actually completed.
- This is an informational business directory, not a medical service or endorsement of any product. Do not publish medical claims or facilitate unlawful listings. Obtain jurisdiction-specific legal review of the directory, eligibility rules, privacy notice and terms before broad promotion.

## Regions

`united-states`, `latin-america`, `europe`, `united-kingdom`, `australia-oceania`, `southeast-asia`, `africa`.

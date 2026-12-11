# Plan My Admission Website

The public website for Plan My Admission and its content dashboard, built with Payload CMS and Next.js in one application. The public site is served on `www.planmyadmission.com` and the Payload dashboard on `cms.planmyadmission.com`.

Payload holds content only: pages, blog posts, categories, media, header, footer and site settings. Leads, AI tool runs and users live in the Plan My Admission server, and every form on the site posts there.

## Stack

- Next.js 16 (App Router, standalone output), React 19
- Payload CMS 3 on MongoDB
- Google Cloud Storage for media, served through signed URLs
- TypeScript, CSS Modules, Motion

## Run locally

```bash
cp .env.example .env
docker compose up -d mongo
pnpm install
pnpm dev
```

Open `http://localhost:3000` for the site and `http://localhost:3000/admin` for the dashboard.

## Scripts

| Script                    | What it does                                            |
| ------------------------- | ------------------------------------------------------- |
| `pnpm dev`                | Start the dev server                                    |
| `pnpm build`              | Production build                                        |
| `pnpm lint`               | ESLint                                                  |
| `pnpm generate:types`     | Regenerate `src/payload-types.ts` after a schema change |
| `pnpm generate:importmap` | Regenerate the Payload admin import map                 |

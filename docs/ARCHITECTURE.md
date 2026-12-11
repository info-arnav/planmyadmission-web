# Plan My Admission Website: Architecture

What the website is and why it is built this way. If a decision here changes, change this doc in the same pull request as the code.

Stack: Payload 3, Next.js 16, React 19, MongoDB (`@payloadcms/db-mongodb`), Google Cloud Storage, pnpm, TypeScript.

## 0. Content integrity

Never invent content or data: no fake students, testimonials, admit results, universities, counsellors, statistics, phone numbers or addresses. Not in pages, seed scripts, placeholders, OG images or structured data. If real content has not been provided, build the structure with the field empty or the section hidden, and ask for it.

## 1. What lives where

PMA is three repos. This one is the public site and its content dashboard.

| Concern                                                        | Owner                                                  |
| -------------------------------------------------------------- | ------------------------------------------------------ |
| Pages, blog posts, categories, media, header, footer, SEO meta | This repo (Payload)                                    |
| Leads, AI tool runs, staff accounts, email                     | The PMA server (`PlanMyAdmission/server`)              |
| Working leads and reviewing tool runs                          | The PMA admin (`PlanMyAdmission/admin`)                |
| Chat                                                           | A Duvi Studio agent, added with a script tag (planned) |

Payload holds content only. It never stores a lead or anything a visitor submits. Every form on the site posts to the server's lead endpoint through a server-side route, so no backend URL or key reaches the browser (planned, with the first form).

## 2. One app, two hosts

One Next.js app serves both the public site and the Payload dashboard. `src/proxy.ts` routes by host:

- `www.planmyadmission.com` and `planmyadmission.com` serve `src/app/(frontend)/`. A request to `/admin` redirects to the dashboard host.
- `cms.planmyadmission.com` rewrites everything to `/admin`, lets `/api` through, and sends `X-Robots-Tag: noindex, nofollow`.
- `localhost` serves both with no routing, so dev needs no host tricks.

`admin.planmyadmission.com` belongs to the separate staff admin, which is why the dashboard is on `cms.`. `payload.config.ts` lists every origin in `cors` and `csrf`.

## 3. Content model

| Collection         | Holds                                                                                         | Access                      |
| ------------------ | --------------------------------------------------------------------------------------------- | --------------------------- |
| `pages`            | Block-built pages (`layout`), slug, SEO meta, drafts                                          | Public reads published only |
| `posts`            | Blog posts: title, slug, hero image, excerpt, rich text, author, categories, SEO meta, drafts | Public reads published only |
| `categories`       | Blog categories                                                                               | Public read                 |
| `media`            | Images with alt text and generated sizes                                                      | Public read                 |
| `users`            | Content and SEO people who log in to the dashboard                                            | Logged-in users only        |
| `service-accounts` | API-key machines, scope `content:post` (for the server's blog writer)                         | Logged-in users only        |

Globals: `header` (navigation and an optional call to action), `footer` (link columns), `site-settings` (site name, default SEO meta, social links).

**One role.** Every logged-in dashboard user can create, edit, publish and delete everything (`src/access/isEditor.ts`). There are no admin, HR or SEO roles.

**Blog pipeline (planned).** The server picks topics, writes posts and makes banners. It sends each post to a Payload endpoint (`/api/v1/posts/ingest`), authenticated with a `content:post` service-account key. Payload converts the markdown to Lexical, saves the banner to `media` and creates a draft. The content team reviews and publishes it here.

## 4. Storage

Uploads go to a private Google Cloud Storage bucket when `GCS_BUCKET` is set, under the `media/` prefix, and to local disk when it is not. Files are served through `src/app/media/[filename]/route.ts`, which streams from a short-lived signed URL, so the bucket itself stays private. Production and development use separate buckets.

## 5. Data flow and caching

- Server components read through the Payload Local API (`src/utilities/getPayload.ts`). The frontend never calls its own REST or GraphQL API.
- Reads are wrapped in `unstable_cache` with tags: per collection (`pages`, `posts`), per document (`page-<slug>`) and per global.
- `afterChange` and `afterDelete` hooks call `revalidateTag(tag, { expire: 0 })` (`src/utilities/revalidate.ts`), so publishing shows on the site at once.
- Content routes export `generateStaticParams` and render unknown slugs on demand. A missing or unpublished slug returns a real 404, never an empty page with a 200.
- Live preview and drafts go through `/next/preview`, which turns on Next's draft mode.

## 6. SEO

- Metadata comes from the Next.js Metadata API only. The root layout builds the title template and default meta from `site-settings`; each page builds its own from its `meta` fields, falling back to the title and excerpt.
- JSON-LD: `Organization` and `WebSite` site-wide, `Article` on blog posts (`src/seo/schema/`).
- `src/app/sitemap.ts` lists the home page, the blog index, and every published page and post.
- `src/app/robots.ts` allows all crawlers, AI crawlers included, and disallows `/admin`, `/api` and `/next/`.
- Everything must be readable without JavaScript: pages and blocks are server components, and motion wrappers render their content in the initial HTML.

## 7. Errors and monitoring

`@sentry/nextjs` reports from the browser and the server when `NEXT_PUBLIC_SENTRY_DSN` is set, and stays off otherwise. `error.tsx` and `global-error.tsx` call `captureException`. `/healthz` answers the container health check.

## 8. Security

- Secrets live only in env files that are never committed. `PAYLOAD_SECRET` is rotated if it ever leaks.
- Access control lives on collection configs, never in route handlers.
- The site accepts no public writes into Payload. Visitor data goes to the server.

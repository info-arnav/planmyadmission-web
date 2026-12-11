# Plan My Admission Website: Engineering

How code is written here: folders, naming, rules and workflows. [ARCHITECTURE.md](ARCHITECTURE.md) covers what is built and why; [DESIGN.md](DESIGN.md) covers how it looks.

## 1. Folder structure

```text
src/
  app/
    (frontend)/        public site: layout, home, [...slug], blog, blog/[slug], next/preview, error and 404
    (payload)/         generated Payload dashboard and API routes; do not hand-edit
    healthz/           health check
    media/[filename]/  streams private media from Google Cloud Storage
    manifest.ts  robots.ts  sitemap.ts  not-found.tsx  global-error.tsx
  access/              isUser, isEditor, publishedOrEditor
  blocks/              one folder per block (config.ts, Component.tsx, styles.module.css) and RenderBlocks.tsx
  collections/         one file per collection
  components/          layout/ (Header, Footer), motion/ (animation primitives), JsonLd, Pagination, PayloadImage, PayloadPage
  constants/           option lists shared by collections (service-account scopes)
  fields/              shared field factories: slug, link, seoMeta
  globals/             Header, Footer, SiteSettings
  seo/                 serverURL and schema/ (organization, website, article)
  styles/tokens.css    design tokens
  utilities/           getPayload, getContent, getGlobals, getPage, revalidate, gcs, ogImage, readingTime, sentry
  payload.config.ts
  payload-types.ts     generated; commit it, never hand-edit
  proxy.ts             host routing (Next 16 name for middleware)
```

Placement rules:

- New section on a page: a folder in `blocks/`, registered on the collection, plus one line in `RenderBlocks.tsx`.
- New content type: a file in `collections/`, a route folder, a builder in `seo/schema/` and an entry in `sitemap.ts`.
- Animation code lives only in `components/motion/`. Blocks never import `motion` directly.
- Client components outside `motion/` only for real interactive chrome such as the header menu or a form.
- One concern per file. Split a file before it grows past about 200 lines.

## 2. Naming

| Thing                      | Convention                       | Example                                      |
| -------------------------- | -------------------------------- | -------------------------------------------- |
| Collection file and export | PascalCase plural                | `collections/Posts.ts`, `export const Posts` |
| Collection slug            | kebab-case plural                | `posts`, `service-accounts`                  |
| Global                     | PascalCase file, kebab-case slug | `globals/SiteSettings.ts`, `site-settings`   |
| Field names                | camelCase                        | `publishedAt`, `heroImage`                   |
| Block folder and component | PascalCase                       | `blocks/Hero/Component.tsx`                  |
| Block slug                 | camelCase                        | `mediaFeature`                               |
| Routes and folders         | kebab-case                       | `app/(frontend)/blog/`                       |
| CSS Module classes         | camelCase                        | `styles.cardMedia`                           |
| Design tokens              | `--kebab-case`                   | `--radius-pill`                              |
| Env vars                   | SCREAMING_SNAKE_CASE             | `GCS_BUCKET`                                 |

A name says what the thing is (`revalidate.ts`, never `helpers.ts`). No abbreviations.

## 3. Code rules

1. TypeScript everywhere. Types come from `payload-types.ts`: run `pnpm generate:types` after any schema change and commit the result.
2. No comments. The one exception is a single line explaining a non-obvious reason, such as an upstream bug, ideally with its URL.
3. No abstraction before the second real use.
4. CSS Modules only, and module files use tokens only: no raw hex, no raw pixel values for spacing or type. A missing value becomes a token in `tokens.css` first. Write a `-webkit-` prefixed property before its standard one, because the CSS optimiser keeps only the last of an identical pair.
5. Server components by default, reading through the Local API.
6. No invented content anywhere (ARCHITECTURE section 0).
7. Access control lives on collection configs.
8. No automated tests and no test tooling. Verify a change by running the site and using the page in a browser.
9. No em dashes in code, copy or docs.

## 4. Database

MongoDB through Payload. Each collection slug is a Mongo collection of the same name; collections with drafts also get `_<slug>_versions`. Relationships store ObjectIds. Globals share one `globals` collection. Never query Mongo directly: go through the Local API so access control, hooks and validation run.

## 5. Environment

| Var                                                              | Purpose                                                   |
| ---------------------------------------------------------------- | --------------------------------------------------------- |
| `NEXT_PUBLIC_SERVER_URL`                                         | Canonical origin; feeds `serverURL` and `metadataBase`    |
| `PAYLOAD_SECRET`                                                 | Payload's signing secret                                  |
| `DATABASE_URL`                                                   | MongoDB connection string                                 |
| `GCS_BUCKET`, `GCS_PROJECT_ID`, `GOOGLE_APPLICATION_CREDENTIALS` | Media storage; leave `GCS_BUCKET` empty to use local disk |
| `NEXT_PUBLIC_SENTRY_DSN`                                         | Turns Sentry on when set                                  |

Real values live in `.env` (dev) and `prod.env` (production), both ignored by git. `.env.example` lists every variable.

## 6. Workflows

- Dev: `pnpm dev`, then the site at `http://localhost:3000` and the dashboard at `/admin`. Mongo comes from `docker compose up -d mongo`.
- Schema change: edit the config, run `pnpm generate:types` and `pnpm generate:importmap`, commit the generated files with it.
- Before pushing: `pnpm lint`, `pnpm exec tsc --noEmit`, `pnpm build`.
- Production: `docker-compose.prod.yml` runs Mongo and the site, published on `127.0.0.1:9600`.
- Commits: Conventional Commits, one line, ending with the Kaneo ticket, for example `feat: add tools hub page (MAR-4)`.

## 7. Motion primitives

`components/motion/` holds the only animation code: `Reveal`, `Stagger`, `NumberTicker`, `GridLines`, `ScrollVelocityMarquee`, `SlideButton`, `WordmarkLight`. Each animates `transform` and `opacity` only, respects `prefers-reduced-motion` itself, and renders its children in the initial HTML.

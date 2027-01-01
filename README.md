# Project Olmec

Institutional website and content studio for Project Olmec, an independent SI/AI research and development laboratory.

**Visionaries of Super Intelligence**  
Research. Build. Train. Deploy.

The public site presents the laboratory’s builds, research, and Living Archive. A signed-in owner can edit page copy and images in place, and can add or revise laboratory records from `/admin` without a code change.

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16.5.3 (App Router, Cache Components) |
| Language | TypeScript 5 |
| UI | React 19.3.1, Tailwind CSS 4.3.3 |
| Database | PostgreSQL via `pg` |
| Local database fallback | PGlite (`@electric-sql/pglite`) when `DATABASE_URL` is unset |
| Identity | Grok Build signed viewer headers, verified by `cursor/identity.ts` |

Node.js **20.9.0 or newer** is required by Next.js 16.5.3. This repository was prepared on Node.js 22.

PostgreSQL **14 or newer** is recommended. The schema uses `jsonb`, `bytea`, `uuid`, `bigserial`, and `timestamptz`.

## Architecture

Public pages read laboratory content from Postgres. If the database cannot be read, the pages fall back to the TypeScript records in `content/` so the site still renders.

```text
Browser
  -> Next.js pages and route handlers
    -> lib/content/store.ts and lib/media.ts
      -> lib/db.ts
        -> PostgreSQL when DATABASE_URL is set
        -> PGlite otherwise, except a published Grok Build server, which requires DATABASE_URL
```

Admin writes go through `/api/admin/*`. Every one of those routes calls `requireAdmin()` before touching the database. Uploaded images are stored as bytes in `media_assets` and served from `/api/media/[id]`.

On first successful content read, `ensureSeeded()` copies the current TypeScript records into empty tables. Later deploys do not overwrite rows the owner has already edited.

### Directory layout

```text
app/
  layout.tsx                      Root layout, fonts, and metadata
  page.tsx                        Home
  globals.css                     Site styles
  icon.svg                        Favicon
  not-found.tsx                   404 page
  robots.ts                       robots.txt, including /admin disallow
  sitemap.ts                      Public sitemap
  about/page.tsx
  builds/page.tsx
  builds/[slug]/page.tsx
  research/page.tsx
  research/[slug]/page.tsx
  intelligence/page.tsx           Capabilities. /capabilities redirects here
  archive/page.tsx
  archive/[slug]/page.tsx
  contact/page.tsx
  credits/page.tsx
  privacy/page.tsx
  terms/page.tsx
  admin/layout.tsx                AdminGate wrapper
  admin/page.tsx                  Content Studio
  api/contact/route.ts            Public inquiry submission
  api/media/[id]/route.ts         Public image bytes for uploaded media
  api/admin/content/route.ts      Read and save page fields and record edits
  api/admin/builds/route.ts       Create, update, reorder, and delete builds
  api/admin/research/route.ts     Create, update, and delete research entries
  api/admin/archive/route.ts      Create, update, and delete archive entries
  api/admin/media/route.ts        List and upload images
  api/admin/inquiries/route.ts    Read contact-form submissions
components/
  Header.tsx Footer.tsx Logo.tsx SiteShell.tsx
  PageIntro.tsx ProjectCard.tsx ArchitectureDiagram.tsx
  BuildsExplorer.tsx ResearchExplorer.tsx ContactForm.tsx
  Reveal.tsx StoneReveal.tsx AdminGate.tsx
  editor/EditorChrome.tsx EditorProvider.tsx EditableText.tsx SiteImage.tsx
  admin/Studio.tsx MediaField.tsx
content/
  builds.ts research.ts archive.ts site.ts types.ts
lib/
  db.ts                           Postgres or PGlite query helper
  auth.ts                         Admin checks
  media.ts                        Image validation and storage
  content/defaults.ts             Default page copy and image paths
  content/store.ts                Load, seed, and save content
cursor/
  identity.ts                     Generated Grok Build identity helper. Do not edit
  identity.dev.ts                 Simulated local viewer
migrations/
  001_create_inquiries.sql
  002_content.sql
  003_selected_builds_copy.sql
public/
  og.jpg                          Link preview image
  images/hero-olmec-pyramid.jpg
  images/olmec-legacy-pyramid.jpg
  images/olmec-about-head.jpg
  images/build-origins-of-life.jpg
  images/build-bnpl-policy.jpg
  images/build-congress-twins.jpg
scripts/migrate.mjs               Applies migrations when DATABASE_URL is set
cursor-app.json                   Declares the Grok Build Postgres database
next.config.ts                    Cache Components, redirects, PGlite package
package.json package-lock.json
tsconfig.json eslint.config.mjs
.env.example                      Documented environment variables
```

## Environment variables

Copy `.env.example` to `.env.local` for local work. Do not commit `.env`, `.env.local`, or any file that contains a real database URL.

| Variable | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | Required in production | Postgres connection string used by the app and, during `npm run build`, by `scripts/migrate.mjs`. If it is unset locally, the app uses PGlite. |
| `DATABASE_URL_UNPOOLED` | Optional | Direct Postgres URL for migrations. Used when `DATABASE_URL` goes through a pooler that cannot hold a session advisory lock. |
| `CURSOR_APP_ID` | Set by Grok Build | Identifies the published app. Do not set it yourself. When it is set, only the host’s signed identity header is trusted, and the running server throws if `DATABASE_URL` is missing. |
| `CURSOR_APP_IDENTITY_ISSUER` | Set by Grok Build | Issuer used to verify identity tokens. Leave unset unless the host provides it. |
| `VERCEL` | Set by Vercel | Disables the simulated local admin viewer. Do not set it by hand. |
| `PORT` | Optional | Port for `next start`. Defaults to 3000. |
| `NODE_ENV` | Set by Next.js | `development` or `production`. In production, PGlite is in-memory and is not durable. |

`NEXT_PHASE` and `npm_lifecycle_event` are set by Next.js and npm during builds. They are not configuration you provide.

## Database schema and seeding

Migrations live in `migrations/` and are additive:

- `001_create_inquiries.sql` creates `inquiries`.
- `002_content.sql` creates `content_meta`, `site_settings`, `page_fields`, `builds`, `research_entries`, `archive_entries`, and `media_assets`.
- `003_selected_builds_copy.sql` updates selected framing strings only when a row still holds the previous default text.

`npm run build` runs `next build` and then `node scripts/migrate.mjs`. The migrate script does nothing when `DATABASE_URL` is unset. When it is set, it applies any migration that is not yet recorded in `schema_migrations`.

Local development without `DATABASE_URL` applies the same migration files to PGlite the first time the app queries the database. Development data is stored in `.pglite/`. Production without `DATABASE_URL` uses an in-memory PGlite database, which disappears when the process restarts. Do not use that mode for a real deployment.

Seeding is separate from migration and happens on the first content read:

1. If `content_meta.seeded` is already `1`, seeding stops.
2. Otherwise the app inserts default page fields from `lib/content/defaults.ts`.
3. It inserts builds from `content/builds.ts`, research from `content/research.ts`, and archive entries from `content/archive.ts`.
4. Existing slugs are left unchanged (`on conflict do nothing`).
5. It then marks the database as seeded.

After that first seed, editing `content/*.ts` does not rewrite the live database. Change published content in the editor or the studio. The TypeScript files remain the fallback if a read fails, and the source for a brand-new empty database.

Public pages show only records with `published = true`. Drafts stay in the studio.

### Uploaded images

`POST /api/admin/media` accepts a `multipart/form-data` field named `file`.

- Allowed types: JPEG, PNG, WebP, detected from the file bytes
- Maximum size: 6 MB
- The file is stored in `media_assets` with a new UUID
- The response URL is `/api/media/<uuid>`

`GET /api/media/[id]` returns the bytes with the stored `Content-Type` and `Cache-Control: public, max-age=31536000, immutable`. Anyone who can open the site can load a published image URL. Listing and uploading require an admin.

Built-in photographs remain in `public/images/` and are referenced by path, for example `/images/hero-olmec-pyramid.jpg`.

## Local development

```bash
git clone <repository-url>
cd <repository-directory>
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

With `DATABASE_URL` empty, no separate Postgres install is required. The first page load creates `.pglite/` and seeds it.

To use a local Postgres server instead:

```bash
createdb project_olmec
```

Set this in `.env.local`:

```bash
DATABASE_URL=postgres://USER:PASSWORD@127.0.0.1:5432/project_olmec
```

Then apply migrations and start the app:

```bash
node scripts/migrate.mjs
npm run dev
```

Useful commands:

```bash
npm run lint
npm run build
npm start
```

`npm run build` needs a successful Next.js production build. Migrations run after that build only when `DATABASE_URL` is set.

## Editing the site

### Edit Page

When the current viewer is an admin, public pages show a bottom-right toolbar with **Edit Page** and **/admin Studio**.

1. Open a page, or use a studio link such as `/?edit=1` or `/about?edit=1`.
2. Turn on **Edit Page**.
3. Click a headline, paragraph, label, or button label and edit it in place.
4. Click a hero, portrait, or build cover to upload a replacement or choose a previously uploaded image.
5. On build cards, use **Move up** and **Move down** to change order.
6. Choose **Save Changes** to write the edits to Postgres, or **Discard** to drop unsaved changes. **Done** leaves edit mode.

Saves revalidate the site. A reload shows the stored copy. The homepage headline shipped with the site is `Visionaries of Super Intelligence`.

### Content Studio

`/admin` is available only to an admin. It has five tabs:

- **Builds** — create, edit, feature, reorder with **Up** and **Down**, publish, or delete a build. A new build is published by default. The form covers title, slug, category, status, short summary, overview, How it works steps, architecture summary, capabilities, cover image, Featured on Home, and Published.
- **Research** — create, edit, or delete a research entry, including title, slug, category, date, summary, hypothesis, observations, cover image, and Published.
- **Living Archive** — create, edit, or delete an archive entry with date, title, category, summary, and details.
- **Pages** — open a page in visual edit mode, and save the brand tagline, supporting line, and footer text.
- **Inquiries** — read contact-form submissions stored in Postgres.

### How admin authentication works

Admin access is decided only from the verified identity in `lib/auth.ts`. A person is an admin when:

- the app visibility is `private` and the viewer is a signed-in person, or
- the app visibility is `team` and that person’s team role is `admin`.

API keys and bots are not admins. Public visitors with no verified identity are not admins. `/admin` returns not found for a non-admin. Write and upload routes return 401 or 403.

**Grok Build.** The host signs the viewer into each request. On the current private app, the signed-in owner is the admin. The app does not have its own password or user table. `cursor/identity.ts` must stay unmodified.

**Local development.** When neither `CURSOR_APP_ID` nor `VERCEL` is set, and the request has no identity header, `cursor/identity.ts` uses the simulated viewer in `cursor/identity.dev.ts`. That viewer is an invented team admin, `dev@example.com`. It is not a real person. This is why the editor appears during local `npm run dev` and local `npm start`.

**Standalone deployments.** The repository does not contain a separate login for Vercel, Railway, Render, or a self-hosted Node server.

- On Vercel, `VERCEL` is set, so the simulated viewer is disabled. Without a Grok Build identity header, nobody is an admin. The public site can still run if `DATABASE_URL` is set and migrations have been applied.
- On Railway, Render, Docker, or a plain Node host, `VERCEL` and `CURSOR_APP_ID` are normally unset. In that case the current code treats every request without an identity header as the simulated local admin. Do not put that deployment on the public internet until admin authentication is replaced with a real standalone check. Until then, keep the editor on a private network or behind host-level access control.

## Production deployment

Set `DATABASE_URL` in every production environment. Run `npm run build` so migrations apply, then start the Next.js server. Confirm the public pages load and that `/admin` is reachable only by the intended owner.

### Grok Build

The published app is `project-olmec`. `cursor-app.json` declares Postgres, and the host sets `DATABASE_URL`, `CURSOR_APP_ID`, and `CURSOR_APP_IDENTITY_ISSUER`. The owner edits the live site from the published URL after signing in. Do not commit production credentials.

### Vercel and managed Postgres

1. Create a Postgres database with Vercel Postgres, Neon, Supabase, or another managed provider.
2. Import the GitHub repository into Vercel.
3. Set the framework to Next.js. Use `npm run build` as the build command.
4. Add `DATABASE_URL`. If the provider gives a pooled URL and a direct URL, set `DATABASE_URL` to the pooled URL and `DATABASE_URL_UNPOOLED` to the direct URL.
5. Deploy. The build applies migrations. The first request seeds content if the database is empty.
6. Open the deployment and confirm the homepage, a build page, and the contact form.

Vercel can host the public site. It does not, by itself, make the current editor available, because this codebase has no Vercel login and Vercel disables the local simulated admin.

### Railway or Render

1. Create a web service from the GitHub repository and a Postgres database.
2. Set `DATABASE_URL` to the database URL supplied by the host.
3. Set the build command to `npm install && npm run build`.
4. Set the start command to `npm start`. The host provides `PORT`.
5. Deploy and open the service URL.

Read the standalone authentication note above before making the service public. The current code will show the editor to anonymous visitors on these hosts.

### Self-hosted Node or Docker

On a Node host:

```bash
npm ci
DATABASE_URL=postgres://USER:PASSWORD@HOST:5432/project_olmec npm run build
DATABASE_URL=postgres://USER:PASSWORD@HOST:5432/project_olmec npm start
```

Put the Node process behind HTTPS. Keep `DATABASE_URL` in the host environment, not in the image or the repository.

A minimal Dockerfile:

```dockerfile
FROM node:22-bookworm-slim
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
ENV NODE_ENV=production
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

Pass `DATABASE_URL` at runtime. The image build can run `npm run build` without a database; migrations then need a release step with `DATABASE_URL` set, because `scripts/migrate.mjs` skips when that variable is empty:

```bash
docker build -t project-olmec .
docker run --rm -e DATABASE_URL="$DATABASE_URL" project-olmec node scripts/migrate.mjs
docker run -p 3000:3000 -e DATABASE_URL="$DATABASE_URL" project-olmec
```

The same standalone authentication warning applies to Docker and self-hosted Node.

## Security notes

- Keep `DATABASE_URL` and `DATABASE_URL_UNPOOLED` out of git.
- Do not edit `cursor/identity.ts`.
- Do not put a real person’s identity in `cursor/identity.dev.ts`.
- Admin checks run on the server. Hiding the toolbar in the browser is not the access control.
- Contact submissions store name, organization, email, interest, message, and a hash of the forwarded IP. The studio shows those inquiries to an admin.
- Uploaded files are accepted only when their bytes match JPEG, PNG, or WebP, and only up to 6 MB.
- SQL uses bound parameters.
- `robots.txt` disallows `/admin` and `/api/admin`.
- The contact API accepts only the interest values `Collaboration`, `Applied systems`, `Research`, and `Other`. The form currently also offers `Scientific swarms`, `Policy systems`, and `Digital twins`, which the API rejects. Use one of the accepted values until those lists are aligned.

## Troubleshooting

**The site renders, but edits disappear after restart.**  
`DATABASE_URL` is unset and the process is running in production, so content was written to in-memory PGlite. Set `DATABASE_URL` and restart.

**`DATABASE_URL is not set` on a published Grok Build server.**  
The published runtime requires Postgres. Confirm the app still declares `"database": "postgres"` in `cursor-app.json` and publish again.

**Migrations did not run.**  
`scripts/migrate.mjs` exits successfully without doing anything when `DATABASE_URL` is empty. Set the variable and run `node scripts/migrate.mjs` or `npm run build` again.

**The editor does not appear.**  
The viewer is not an admin. Locally, confirm `CURSOR_APP_ID` and `VERCEL` are unset and `cursor/identity.dev.ts` still exports the simulated admin. On Grok Build, confirm you are signed in as the owner of the private app.

**The editor appears for everyone.**  
The server is running without `CURSOR_APP_ID` and without `VERCEL`, so the simulated local admin is active. That mode is for local development only.

**PGlite fails to start.**  
Stop every process using `.pglite/`, delete that directory, and start the app again. Only one process can open the local PGlite folder at a time.

**An uploaded image does not appear.**  
Confirm the upload returned a `/api/media/...` URL, the file was JPEG, PNG, or WebP, and it was 6 MB or smaller. Then save the page or record that should use the new URL.

**`npm run build` fails while reading content.**  
The production build can fall back to the TypeScript seed records when the database is unavailable. A failure usually means a code or type error. Run `npm run lint` and rebuild after fixing it.

## License and content

Laboratory copy, build records, and the photographs in `public/images/` are part of the Project Olmec site. Keep unpublished research claims, client names, and unverified metrics out of public records.

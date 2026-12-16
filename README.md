# Shefford Martial Arts

A proposed independent guide to martial arts in Shefford and the surrounding villages in Bedfordshire. The Athletic design uses Wordmark 02 (Stacked), Barlow Condensed, DM Sans and Burgundy & Ivory. Real listings are available for private review. Publication and indexing remain off.

## Directory

The review includes nine club profiles across six disciplines. The homepage shows local training by day. The timetable filters 16 entries by discipline and location. Sunday Tai Chi has two finishing times for one mixed class. Coverage includes Chicksands, where we have no listing yet.

All club participation and publication permissions are pending. See the internal [club research and outreach notes](docs/CLUB-RESEARCH.md) for sources, conflicting details and questions. Keep these notes in the repository. The review banner explains the proposal and provides no access control.

## Local review

Use npm and Node 22.13+ on the 22 line or Node 24 LTS. The tests use Node’s built-in TypeScript stripping and ESLint 10 requires a recent Node release.

```sh
npm ci
npm run dev -- --hostname 127.0.0.1
```

Open [the homepage](http://localhost:3000) to browse disciplines, clubs, the weekly timetable, first-visit guidance and About. Local development renders the real drafts. Keep the development server on loopback.

The [living style guide](http://localhost:3000/style-guide) is permanent. It works by direct URL in development and production without sign-in. It is unlinked from site navigation, crawlable, noindex and excluded from the sitemap. Use only public-safe examples there.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Run the development server |
| `npm run lint` | ESLint with Next.js and TypeScript rules |
| `npm run typecheck` | Generate route types, then run strict TypeScript without emitting files |
| `npm test` | Node tests for relationships, publication, SEO and colour contrast |
| `npm run check` | Lint, type-check and run tests |
| `npm run build` | Build the static App Router pages and metadata routes |
| `npm start -- --hostname 127.0.0.1` | Serve the last build locally after stopping dev or selecting a different port |

Run `npm run check` and verify both the private preview and fresh default build before handover. Check combined timetable filters, the empty result, keyboard reset and links to specific session details. In the default build expect 404s for all draft profiles, an empty sitemap and a crawlable, noindex style guide. Next’s CSS workers need local port access during builds. Use a supported Node version if npm reports engine warnings. The TypeScript test runner may print experimental or module detection notices.

## Environment

No environment file is needed. A default build filters out unapproved listings and returns 404 for their detail pages. Leave indexing settings unset for local work. Set `SITE_ENV=preview` on any future preview and enable the hosting provider’s private access controls before sharing. Never serve a production build on a preview hostname or expose `next dev`. All settings are server-only.

| Setting | Launch behaviour |
| --- | --- |
| `PRIVATE_REVIEW` | Only enable on a protected preview. Blocks indexing when set to `true` |
| `SITE_ENV` | Only the exact value `production` can open the gate in a production build |
| `SITE_URL` | Confirmed, bare HTTPS origin, without credentials, query, path or fragment |
| `ENABLE_INDEXING` | Must explicitly equal `true` |
| `VERCEL_ENV` | When supplied by Vercel, must also equal `production` |

For a local production-mode review with the real drafts, leave `ENABLE_INDEXING` unset and run both commands with the same settings.

```sh
SITE_ENV=preview PRIVATE_REVIEW=true npm run build
SITE_ENV=preview PRIVATE_REVIEW=true npm start -- --hostname 127.0.0.1 --port 3100
```

Review builds embed draft text in static files. These flags do not provide access control. Never promote review output to a public host. Stop the server and run a fresh default build afterwards. Use the same configuration at build and runtime. Rebuild after changes. Follow [the launch checklist](docs/SEO.md) before changing that.

## Project map

- `app/` contains routes, local fonts and licences, global tokens, component styles and the homepage. Design reference specimens live under `app/style-guide/`.
- `components/` holds shared layout, UI, discipline, club and timetable views.
- `types/`, `data/` and `lib/directory.ts` describe the content and relationship checks. Real drafts live in `data/listings.ts`. The style guide uses only `data/review.ts` specimens.
- `lib/site-config.ts`, `lib/pages.ts` and `lib/seo.ts` govern launch settings and metadata. The App Router serves robots, sitemap and the temporary typographic icon.
- `lib/content.ts` selects the visible directory. `proxy.ts` checks detail URLs before streaming.
- `tests/` holds dependency-free Node tests.

Read [Project](docs/PROJECT.md), [Design system](docs/DESIGN-SYSTEM.md), [SEO and release checks](docs/SEO.md) and [agent guidance](AGENTS.md).

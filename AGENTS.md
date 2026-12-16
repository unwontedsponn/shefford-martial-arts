<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

## Shefford Martial Arts

- Read `README.md` and the relevant guide in `docs/`. Update them when decisions, commands or release behaviour change.
- Cover Shefford and the surrounding villages. Include a place in training lists only when a visible session supports it. Treat the coverage statement separately.
- Keep one profile per club. Reuse discipline and venue IDs, including across clubs. Derive days, times and filter options from resolved sessions. Keep timetable anchors stable and use the club’s own timetable for each venue.
- Keep `docs/CLUB-RESEARCH.md` internal. Record discrepancies and unresolved questions there. Never import the notes into the application or include public contact leads in the style guide. Keep the proposal notice in review builds.
- Help people discover independent local clubs. Use British English and a welcoming tone. Never invent schedules, instructors, credentials, affiliations, contact details or outcomes. Use labelled fictional listings only in the permanent style guide.
- Keep the root App Router, strict TypeScript, npm lockfile and Tailwind 4 Turbopack integration. Prefer static Server Components, small interactive boundaries, native HTML and typed local data. Justify new dependencies. Avoid speculative services and third-party requests.
- Reuse `components/` and semantic tokens from `app/globals.css`. Preserve Burgundy & Ivory, mobile-first layouts, fluid typography and reduced motion. No stock, generated or placeholder media. Use the selected Athletic identity with square controls, Barlow Condensed for major headings and discipline names, and DM Sans for smaller headings and interface text. Use Wordmark 02 (Stacked) in the shared header and footer.
- Target WCAG 2.2 AA. Verify keyboard flow, visible focus, control names, errors, contrast, zoom and reflow at 320, 390, 768, 1024 and 1440px. Check the hero, full-row discipline links and weekly timetable. Profile production builds against the targets in `docs/SEO.md`.
- Only verified and published entities may reach public output. Filter relationships with `publicDirectory`. Use central metadata and canonical helpers. Require explicit instructor approval for local club data, even for source-verified records. Use the filtered server data in `lib/content.ts`. Keep previews private and noindex and sitemaps restricted to approved pages. Never assume a domain or enable launch implicitly.
- Maintain `/style-guide` as a directly accessible, unauthenticated design reference in every build. Keep it out of public navigation and sitemaps. Allow crawling and preserve noindex. Never put sensitive or real draft records there. Update examples alongside shared components and tokens.
- Protect instructor privacy and children’s safeguarding. Obtain permission for identifiable details or media. No secrets, tracking or form collection in review examples.
- Run `npm run check` and `npm run build`. Check the production guide returns 200 with noindex and withheld profiles return 404. Inspect indexing headers and verify browser behaviour after visual changes. Report actual checks and limitations.

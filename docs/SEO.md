# Local discovery and release

## Help people find the right class

Start from a real question about travel, practice, cost, age, access or what happens on a first visit. Use an instructor’s approved language and accurate venue details. Shefford Martial Arts covers Shefford and the surrounding villages. The homepage title is “Shefford Martial Arts | Local Clubs & Classes”. Distinguish the editorial area from venues with listed classes. Avoid promises of training in Chicksands without a confirmed session. Mention nearby towns only when genuinely relevant. Never relabel a discipline to capture boxing, kickboxing, children’s classes or self-defence queries. Avoid cloned location pages, repeated keywords and unsupported claims. See the [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide).

Use stable lower-case paths and hyphenated slugs. The homepage links to `/disciplines`, `/clubs`, `/timetable`, `/getting-started` and `/about`. Discipline pages lead to club profiles through weekly sessions. Timetable links target individual class details including the venue on each club profile. Each class links back to its discipline. Filters use local state and session fragments share the profile canonical. Do not generate indexable combinations of filters or venues. Use visible breadcrumbs, preserve permanent slugs and redirect genuine replacements.

## Current controls

- All pages default to noindex and nofollow. The header in `next.config.ts` covers private builds and permanently covers `/style-guide`. The guide is available without authentication in every environment. Exclude it from public navigation, the registry, canonical output and sitemaps. Leave it crawlable so noindex is visible.
- `lib/content.ts` selects draft data only for local development or an explicit private preview. Normal production output withholds drafts. `proxy.ts` checks only club and discipline detail paths so missing records return HTTP 404 before streaming starts. Both renderers check visibility again. When no records are approved, Cache Components validates a reserved missing slug that renders 404.
- `lib/site-config.ts` owns the name, core page descriptions and launch settings. `lib/pages.ts` builds the registry using the filtered directory. Titles and descriptions distinguish pages during review. `lib/seo.ts` withholds canonical, social and structured output until the launch and publication checks pass. Keep metadata consistent with visible content and follow the [Next.js Metadata API](https://nextjs.org/docs/app/getting-started/metadata-and-og-images).
- `app/sitemap.ts` includes approved canonical URLs only. Only add modification dates from reliable records. `app/robots.ts` omits the sitemap until there is something to publish. It allows crawling so that a reachable page’s [noindex directive can be seen](https://developers.google.com/search/docs/crawling-indexing/block-indexing). Robots rules do not restrict access.
- No hosting account is configured here. Before any preview is shared, enable provider authentication or a private network for the entire host, including asset and route endpoints. Test access in a signed-out browser and check alternate hostnames. Keep preview builds separate from launch builds. Use `SITE_ENV=preview` and `PRIVATE_REVIEW=true` at build and runtime only behind access controls. Leave indexing disabled. Draft HTML and metadata are included in review output. A Vercel preview flag also blocks launch. Other providers must explicitly separate their build environments. Keep sensitive material out of all rendered data.

## Structured data

The homepage can emit a minimal [WebSite](https://schema.org/WebSite) after approval and launch. Serialise JSON-LD on the server, escape less-than characters and check the rendered source. No schema is emitted today.

Consider [BreadcrumbList](https://schema.org/BreadcrumbList) only for a real visible trail. Assess [SportsClub](https://schema.org/SportsClub) carefully because it is a subtype of [SportsActivityLocation](https://schema.org/SportsActivityLocation). A club using a hired hall and the hall itself are separate entities. Choose appropriate organisation and place types for the actual facts and reference distinct IDs. Never describe the guide as a local business or academy. Use [Organization](https://schema.org/Organization) only if an actual organisation exists. Keep all facts visible and approved. No invented addresses, hours, ratings or relationships. Check [Google’s structured data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies), the Schema Markup Validator and supported results in the Rich Results Test. Valid markup guarantees neither search features nor rankings.

## Local presence

Ask club owners to review [Business Profile eligibility](https://support.google.com/business/answer/13763036?hl=en) individually. Check authority to represent hired premises before listing a recurring class. Keep the guide off Business Profiles unless it independently qualifies. Agree consistent names, locations and contact details across club sites, venue listings and eligible profiles. Invite honest reviews from genuine students without incentives or filtering.

Offer useful, current links to town and parish councils, community halls, existing club websites, local organisations and relevant event organisers. Link to a genuine class or venue resource where appropriate. Keep a named contact responsible for correcting stale information.

## Public launch checklist

1. Confirm the publisher, domain and HTTPS redirects. Review all rendered copy and page descriptions. Get written approvals for copy, people, contact details and any media. Check privacy and safeguarding. Review the temporary icon and prospective share images.
2. Filter entity data before rendering. Set each approved page to `verified` and `published` in the shared registry and use `pageMetadata`. Check draft, demonstration and unknown routes. Verify navigation, canonical URLs, social previews, headings and JSON-LD against visible content.
3. Run `npm run check` and `npm run build`. Start locally and inspect HTTP responses, page source, robots and sitemap. Test authorisation separately on the hosting platform. Confirm previews remain private and noindex. Check the guide returns 200 with noindex and remains absent from the sitemap.
4. Remove `PRIVATE_REVIEW`. Only on the intended production host set `SITE_ENV=production`, the confirmed HTTPS origin in `SITE_URL` and `ENABLE_INDEXING=true`. Build with production settings and keep them identical at runtime. Do not promote a preview artefact. Verify the intended sitemap, self-canonicals, status codes and absence of unintended noindex headers before opening public access.
5. Verify the domain in [Search Console](https://search.google.com/search-console/about) through DNS, submit the public sitemap, inspect representative URLs and monitor indexing, crawl errors and Core Web Vitals. If private material is exposed, restrict host access immediately, remove it, rebuild and review cached copies. Turning off indexing requires another build.

## Performance and measurement

Aim for [Core Web Vitals](https://web.dev/articles/vitals) at the 75th percentile separately on mobile and desktop. LCP ≤ 2.5s, INP ≤ 200ms and CLS ≤ 0.1.

Before significant releases, profile a production build on a cold cache with mobile throttling. Compare several Lighthouse runs, inspect the largest paint and layout shifts in DevTools, exercise menu and timetable interactions and inspect transferred JS, CSS, fonts and unwanted requests. Keep static rendering, local fonts, reserved media dimensions and small client boundaries. Cache only approved content and refresh after corrections. Development tooling and laboratory results cannot demonstrate real-user performance.

After launch, compare field data when available, relevant local queries and clicks with aggregate club-reported enquiries and first attendances. Ask clubs for totals only. Document limitations such as sparse local traffic and uncertain attribution. Review privacy and consent before introducing any additional measurement. There is no tracking in this build.

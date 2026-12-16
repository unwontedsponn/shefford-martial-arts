# Athletic design system

Shefford Martial Arts uses the Athletic direction selected in visual review. Burgundy & Ivory, Barlow Condensed, DM Sans, square controls and the photography-free layout are agreed. Keep the confident sporting character approachable through concise copy, open layouts and equal prominence for each discipline. Wordmark 02 (Stacked) is the primary identity. A simple ivory S on Burgundy is the browser icon.

## Influences

Read-only review of the [personal portfolio](https://www.benspooner.co.uk/) repository showed Inter with Source Serif 4, fluid scales, paper tones and separate reading and wide measures. [Connection Clinic](https://www.connectionclinic.co.uk/) pairs Inter with Cormorant Garamond, semantic colours and a responsive header with clear current states. [Hayley Spooner](https://hayleyspooner.com/) uses serif headings, quiet separators, mobile navigation and distinct editorial sections. [London Fight Factory](https://londonfightfactory.com/) makes the timetable and different disciplines easy to find. Here type, space and rules carry the hierarchy, with no borrowed imagery or identity.

## Wordmark and permanent reference

Use `Brand` in the shared header and footer. The SHEFFORD line is set in DM Sans above bold Barlow Condensed MARTIAL ARTS. Use Ink and Burgundy on Ivory, reversing both lines to Ivory in the footer. Keep the text readable at narrow widths. The root layout preloads only the local Latin WOFF2 files for Barlow Condensed Bold and variable DM Sans, with licences in `app/fonts`.

Open `/style-guide` directly in any environment. This is an unauthenticated internal reference. Anyone who knows the URL can read it. Use the same components as the site, keep examples labelled and fictional, and never include draft listings, private contacts or sensitive notes. Update the specimens whenever shared behaviour or tokens change. The route stays out of public navigation and the sitemap, with noindex and no crawl block.

## Homepage and components

Use one header and footer across all pages. Put About in the footer. The guide has a separate **Sections** menu for jumping to examples. Use smaller ivory introductions and breadcrumbs for internal pages.

- Keep the full-width burgundy hero. From 60rem, a larger headline column sits beside bottom-aligned copy and actions. Below that width let the copy follow the headline. Keep the primary discipline link visually stronger than the timetable link, with both accessible by keyboard.
- Use bold uppercase Barlow Condensed for display, page titles, major headings and discipline names in the listings. Use sentence-case DM Sans for smaller headings, instructor details, timetable days and controls. Keep supporting metadata quiet. Avoid repeating a display treatment in ordinary class information.
- Give each discipline a single horizontal link with origin, introduction, location and a consistent end arrow. At narrower widths reflow the description and location around the name. Use a subtle full-row background on hover and keyboard focus, plus an outline for keyboard users. Leave rows unnumbered so they read as equally weighted choices.
- Keep site and guide spacing independent. Site sections use 48–80px of fluid vertical padding. The discipline list ends on a divider and shares the following section’s spacing. The hero uses 48–100px. The reference area scopes its section padding to 40–64px for closer comparison. All figures assume the default root size.
- The homepage pairs start times with discipline names in one row per active day. Use a restrained coverage line in About. Keep the proposal notice above the header in review builds only.
- Show several training locations in the same discipline row. The club index lists each club once with its towns, disciplines and days. Use DM Sans for club names and reserve the condensed display face for major headings and discipline names.
- The full timetable groups by weekday with visible times, venues, known eligibility and any separate training interval. Use native labelled selects for discipline and location, a clear button and an announced count or empty result. Keep the full list readable without JavaScript. Compact discipline rows and full timetable rows link to stable session IDs on the relevant club profile.
- The guide demonstrates shared disciplines, multiple venues, a club teaching two arts, both weekly layouts, filters and linked class details using fictional fixtures.

## Tokens and scales

`app/globals.css` supplies raw palette values, semantic variables and Tailwind 4 `@theme inline` mappings. Use roles such as `text-accent`, `bg-secondary` or `var(--divider)` in components. Keep swatch captions, documentation and contrast tests in sync when changing the palette.

| Colour | Value | Role |
| --- | --- | --- |
| Ivory | `#F8F6F1` | Page and text on burgundy |
| Stone | `#E8E0D7` | Secondary background and informational surfaces |
| Ink | `#292522` | Main text and review toolbar |
| Burgundy | `#792F32` | Accent, links, buttons and selected emphasis |
| Taupe | `#B49A82` | Decorative rules on ivory and supporting detail on ink |

Separate surface, muted, divider, control, hover, pressed, focus, warning, success and error variables protect contrast. Use the stronger control border for inputs. Pair colour with text or a shape. Keep light surfaces throughout.

- Use `.wrap` for an 80rem maximum, fluid 20–48px gutters and `.reading` for a 65ch measure. Use `.split` for a heading and content column. Stack by available width.
- Use the Tailwind quarter-rem step. Common steps are 4, 8, 12, 16, 24, 32, 48, 64, 96 and 128px at default size. Use 1px rules and square corners.
- Display, title, heading, subheading, minor, small-heading and caption-heading are visual styles. Choose actual heading levels by document outline. The specimen list uses definition terms to avoid false sections. Body type is fluid from 16 to 18px. Reserve small tracked labels for short navigation cues.
- Use shared components under `components/` and shared styles in `app/components.css`. Keep guide controls and sample layout under `app/style-guide/`. Use links for destinations and buttons for actions. Lucide icons support the text. Label icon-only controls.
- Use 180ms ease-out colour transitions and disable motion for reduced-motion users. Keep hover geometry stable. Avoid shadows, decorative panels and entrance sequences.

## Accessibility and media

Target [WCAG 2.2 AA](https://www.w3.org/TR/WCAG22/). Check text at 4.5:1 or better, large text and essential boundaries at 3:1 or better. Give interactive elements visible keyboard outlines and aim for 44px touch areas. Check Tab and Shift+Tab, Enter, Space and Escape, skip navigation, menu closure, visible focus around the sticky toolbar, form names and errors. Test 320, 390, 768, 1024 and 1440px, 200% text, reflow, reduced motion and a screen reader before release. Automated tests cover colour pairs and cannot establish full compliance.

Do not add placeholder containers, stock media, generated pictures or generic martial arts illustrations. When approved material exists, insert a figure in the shared grid or reading flow. Reserve its aspect ratio, use responsive image sizes and appropriate alternative text. Caption video and avoid autoplay.

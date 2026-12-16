# Project brief

Shefford & Clifton Martial Arts is the agreed name for a shared local guide. Someone new to Bedfordshire should be able to find a nearby club, understand the practice, see when it meets and contact the right person. It should also help experienced students explore another discipline and help parents check suitability before visiting.

## Scope and independence

The initial editorial leads are Muay Thai in Shefford and Japanese Ju Jitsu in Clifton. These pairings come from the brief and await instructor approval for publication. Treat both disciplines equally. Adults starting out, families, experienced practitioners, new residents and people interested in fitness, culture or personal development should all feel welcome.

Each club owns its teaching, fees, membership, venue arrangements and enquiries. Never imply joint ownership, accreditation, shared membership or endorsement. The website has no premises. Cross-training and community events are possible later, as is a separate academy project if circumstances change. No such arrangements are confirmed.

## Content workflow

Use strict local data and stable IDs. Keep the following entities separate.

| Entity | Responsibilities |
| --- | --- |
| Discipline | Name, permanent slug, origin and introductory copy |
| Club | Public identity and slug, disciplines and venues by ID, optional pricing and authorised contact routes |
| Instructor | Approved public name, club IDs and optional contact details |
| Venue | Named place, town, optional address and contact information |
| Session | Weekly local day, 24-hour start and end in Europe/London, age group, experience level, linked club, venue, discipline, instructors and optional price |

The relationships support several clubs per art, multiple venues and instructors working across clubs. Each entity can carry approved photos with alternative text or video with captions. Confirm exceptions such as school holidays with clubs before showing calendar dates.

1. Keep fictional fixtures in `data/review.ts` with `demo` and `draft`. They belong only in the permanent, unauthenticated style guide. Never promote a demonstration record.
2. Enter genuine submissions in `data/listings.ts` as drafts. Record the source type and public URLs. Keep a private record of correspondence, permission, review date and person responsible. Omit unknown facts.
3. Treat source verification, instructor permission and editorial publication independently. A website can verify a fact while permission remains pending. Club, venue, instructor and session records need `verified`, explicit `instructorApproval: "approved"` and `published`. Review discipline articles separately. Revert disputed or changed records to draft.
4. Use `lib/content.ts` for visible content. Outside local development and explicit private preview builds, `publicDirectory` removes hidden references and omits sessions with unresolved or mismatched records. The timetable sorts by weekday and local start time. A separate training interval fits within the advertised session.
5. Check stable IDs and slugs, time validity, venue changes and holiday exceptions regularly. Do not promote a private review build.

## Phase 3 and outstanding approvals

The homepage, discipline and club indexes, two discipline articles, two club profiles, timetable, beginner guide and About are implemented. The permanent style guide shares the site header, footer, hero, rows and class details. The stacked wordmark is approved. No launch has been authorised.

### Shefford Muay Thai

The project brief supplies the working name, Micky Marcantonio, a local village hall in Shefford, and Monday 18:30–19:30. Confirm the official club and venue names, address, times, minimum age, previous experience, equipment, prices, first-visit arrangements, instructor background and qualifications, approved contact route and any website or social links. Obtain permission for the listing and name before publication.

### Enso Ju Jitsu

Checked the club’s [homepage](https://www.enso-jujitsu.co.uk/), [class information](https://www.enso-jujitsu.co.uk/classes/) and [Ju Jitsu overview](https://www.enso-jujitsu.co.uk/ju-jitsu/). The club describes Lee Alexander Renshi’s background and grade. At All Saints Church Hall in Clifton the Tuesday session runs 19:30–21:30, including preparation and clearing away. Training runs 19:45–21:15. The club advertises a free first visit and welcomes observers. The independent website remains the primary contact route.

Obtain instructor approval for the profile, grade, venue, suitability, timetable and newcomer information. Recheck time-sensitive facts before launch. Regular fees and any separate contact details are omitted. Use the official site for changes.

### Next steps

Confirm the responsible editor, review dates, domain and hosting access controls before the launch checklist. Other disciplines, booking, payments and accounts remain outside scope.

## Privacy and safeguarding

There are no submissions, analytics, tracking cookies or third-party embeds. Prefer an approved club contact route. Before collecting enquiries, agree who receives them, what is necessary, retention, deletion, access controls and a clear privacy notice. Review any measurement or consent requirements before adding scripts. Route questions about children through parents or guardians and the relevant club’s safeguarding contact. Agree permission, withdrawal and removal procedures before publishing identifiable people, particularly children. Keep attendance records and sensitive information off this site.

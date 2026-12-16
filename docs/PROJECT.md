# Project brief

Shefford Martial Arts is the agreed name for a shared local guide. Someone new to Bedfordshire should be able to find a nearby club, understand the practice, see when it meets and contact the right person. It should also help experienced students explore another discipline and help parents check suitability before visiting.

## Scope and independence

The guide covers Shefford and the surrounding villages. Initial coverage includes Clifton, Campton, Meppershall and Chicksands. The coverage statement describes the area of interest. Only locations with resolved sessions appear as training options. Add nearby places through venue records as the directory grows. Adults starting out, families, experienced practitioners, new residents and people interested in fitness, culture or personal development should all feel welcome.

Each club owns its teaching, fees, membership, venue arrangements and enquiries. Never imply joint ownership, accreditation, shared membership or endorsement. The website has no premises. Cross-training and community events are possible later, as is a separate academy project if circumstances change. No such arrangements are confirmed.

## Content workflow

Use strict local data and stable IDs. Keep the following entities separate.

| Entity | Responsibilities |
| --- | --- |
| Discipline | Name, permanent slug, origin and introductory copy |
| Club | Public identity and slug, disciplines and venues by ID, optional pricing and authorised contact routes |
| Instructor | Approved public name, club IDs and optional contact details |
| Venue | Named place, town, optional address and contact information |
| Session | Weekly local day, 24-hour start and end in Europe/London, optional age group, experience level and attendance note, linked club, venue, discipline, instructors and optional price |

The relationships support several clubs per art, multiple venues and instructors working across clubs. Each entity can carry approved photos with alternative text or video with captions. Confirm exceptions such as school holidays with clubs before showing calendar dates.

1. Keep fictional fixtures in `data/review.ts` with `demo` and `draft`. They belong only in the permanent, unauthenticated style guide. Never promote a demonstration record.
2. Enter genuine submissions in `data/listings.ts` as drafts. Record the source type and public URLs. Keep a private record of correspondence, permission, review date and person responsible. Omit unknown facts.
3. Treat source verification, instructor permission and editorial publication independently. A website can verify a fact while permission remains pending. Club, venue, instructor and session records need `verified`, explicit `instructorApproval: "approved"` and `published`. Review discipline articles separately. Revert disputed or changed records to draft.
4. Use `lib/content.ts` for visible content. Outside local development and explicit private preview builds, `publicDirectory` removes hidden references and omits sessions with unresolved or mismatched records. The timetable sorts by weekday and local start time. A separate training interval fits within the advertised session.
5. Check stable IDs and slugs, time validity, venue changes and holiday exceptions regularly. Do not promote a private review build.

## Directory and review

The private preview shows nine proposed profiles, six discipline articles and 16 timetable entries across five days. A notice on every review page explains that participation has yet to be agreed. The [internal research notes](CLUB-RESEARCH.md) track contacts, sources, conflicts and outstanding questions for each club. No instructor has approved publication.

- Use one profile for a club teaching across villages. TAGB links to both Campton and Shefford. JKSK shares the Shefford Town Memorial Association venue with TAGB. A venue can host unrelated clubs.
- Group both Taekwondo clubs under one discipline, explaining each association on its profile. Link JKSK and ATSK to Karate, and both Shefford Muay Thai and Krusader to Muay Thai. List only confirmed local offerings from larger organisations.
- Each session points to a single club, venue and discipline, with zero or more named instructors. Leave missing ages and levels absent. Never infer the local teacher from a school leader or venue contact.
- Keep distinct time windows for different groups, including the two Sunday Tai Chi finishes. Mark the Shefford Muay Thai finish as provisional in review. Resolve the conflicting age and time evidence before approval.

Confirm the responsible editor, review dates, domain and hosting access controls before launch. Booking, payments and accounts remain outside scope.

## Privacy and safeguarding

There are no submissions, analytics, tracking cookies or third-party embeds. Prefer an approved club contact route. Before collecting enquiries, agree who receives them, what is necessary, retention, deletion, access controls and a clear privacy notice. Review any measurement or consent requirements before adding scripts. Route questions about children through parents or guardians and the relevant club’s safeguarding contact. Agree permission, withdrawal and removal procedures before publishing identifiable people, particularly children. Keep attendance records and sensitive information off this site.

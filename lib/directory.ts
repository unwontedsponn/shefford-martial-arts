import { weekdays } from "../types/index.ts";
import type { Directory, Publication, Session } from "../types/index";

export function isPublic(
  item: Publication & { instructorApproval?: "pending" | "approved" },
) {
  return (
    item.instructorApproval !== "pending" &&
    item.publication === "published" &&
    item.verification === "verified"
  );
}

// Resolve the whole class or omit it. Never fill missing relationships from drafts.
export function resolveSession(data: Directory, session: Session) {
  const club = data.clubs.find((item) => item.id === session.clubId);
  const venue = data.venues.find((item) => item.id === session.venueId);
  const discipline = data.disciplines.find(
    (item) => item.id === session.disciplineId,
  );
  if (
    !club ||
    !venue ||
    !discipline ||
    !club.venueIds.includes(venue.id) ||
    !club.disciplineIds.includes(discipline.id)
  )
    return;

  const instructors = data.instructors.filter(
    (item) =>
      session.instructorIds.includes(item.id) && item.clubIds.includes(club.id),
  );
  if (instructors.length !== session.instructorIds.length) return;

  return { session, club, venue, discipline, instructors };
}

export function publicDirectory(source: Directory): Directory {
  const approvedByInstructor = (
    item: Publication & { instructorApproval?: "approved" | "pending" },
  ) => item.instructorApproval === "approved" && isPublic(item);
  const disciplines = source.disciplines.filter(isPublic);
  const venues = source.venues.filter(approvedByInstructor);
  const clubs = source.clubs.filter(approvedByInstructor).map((club) => ({
    ...club,
    disciplineIds: club.disciplineIds.filter((id) =>
      disciplines.some((d) => d.id === id),
    ),
    venueIds: club.venueIds.filter((id) => venues.some((v) => v.id === id)),
  }));
  const instructors = source.instructors
    .filter(approvedByInstructor)
    .map((instructor) => ({
      ...instructor,
      clubIds: instructor.clubIds.filter((id) =>
        clubs.some((c) => c.id === id),
      ),
    }))
    .filter((item) => item.clubIds.length);
  const data = {
    disciplines,
    venues,
    clubs,
    instructors,
    sessions: source.sessions.filter(approvedByInstructor),
  };
  return {
    ...data,
    sessions: data.sessions.filter((item) => resolveSession(data, item)),
  };
}

export type ClassDetails = NonNullable<ReturnType<typeof resolveSession>>;

export function privateReview(env: NodeJS.ProcessEnv) {
  if (env.VERCEL_ENV === "production" || env.SITE_ENV === "production")
    return false;
  return (
    env.NODE_ENV === "development" ||
    (env.SITE_ENV === "preview" &&
      env.PRIVATE_REVIEW === "true" &&
      env.ENABLE_INDEXING !== "true")
  );
}

export function classDetails(data: Directory) {
  return data.sessions
    .flatMap((session) => {
      const details = resolveSession(data, session);
      return details ? [details] : [];
    })
    .sort(
      ({ session: a }, { session: b }) =>
        weekdays.indexOf(a.day) - weekdays.indexOf(b.day) ||
        a.start.localeCompare(b.start) ||
        a.end.localeCompare(b.end),
    );
}

export function disciplineRows(data: Directory, classes: ClassDetails[]) {
  return data.disciplines.map((discipline) => {
    const towns = new Set(
      classes
        .filter((row) => row.discipline.id === discipline.id)
        .map((row) => row.venue.town),
    );
    return {
      discipline,
      location: [...towns].join(" · "),
      href: "/disciplines/" + discipline.slug,
    };
  });
}

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Club } from "@/types";
import type { ClassDetails } from "@/lib/directory";
import { TimeRange } from "./timetable";
import { ActionLink } from "./ui/action";

export function ClubList({
  clubs,
  classes,
}: {
  clubs: Club[];
  classes: ClassDetails[];
}) {
  return (
    <ul className="club-list">
      {clubs.map((club) => {
        const rows = classes.filter((row) => row.club.id === club.id);
        const places = [...new Set(rows.map((row) => row.venue.town))];
        return (
          <li key={club.id}>
            <Link href={"/clubs/" + club.slug}>
              <div>
                <p className="label">{places.join(" · ")}</p>
                <h2 className="heading">{club.name}</h2>
              </div>
              <div className="space-y-3">
                {rows.map(({ discipline, session }) => (
                  <div key={session.id}>
                    <strong>{discipline.name}</strong>
                    <p>
                      {session.day} · <TimeRange {...session} />
                    </p>
                  </div>
                ))}
              </div>
              <ArrowUpRight size={28} aria-hidden />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function ClassFacts({
  details,
  example = false,
}: {
  details: ClassDetails;
  example?: boolean;
}) {
  const { club, session, venue, discipline } = details;
  return (
    <div className="facts" id={example ? club.slug : undefined}>
      <h3 className="subheading">{example ? club.name : session.day}</h3>
      <dl>
        <div>
          <dt>Discipline</dt>
          <dd>
            {example ? (
              discipline.name
            ) : (
              <Link
                className="inline-link"
                href={"/disciplines/" + discipline.slug}
              >
                {discipline.name}
              </Link>
            )}
          </dd>
        </div>
        <div>
          <dt>Session</dt>
          <dd>
            {example && session.day + " · "}
            <TimeRange {...session} />
          </dd>
        </div>
        {session.training && (
          <div>
            <dt>Training</dt>
            <dd>
              <TimeRange {...session.training} />
            </dd>
          </div>
        )}
        <div>
          <dt>Venue</dt>
          <dd>
            {venue.name}, {venue.town}
          </dd>
        </div>
        <div>
          <dt>Who can join</dt>
          <dd>
            {[session.ages, session.level].filter(Boolean).join(". ")}
            {session.ageNote && ". " + session.ageNote}
          </dd>
        </div>
        {session.pricing && (
          <div>
            <dt>Cost</dt>
            <dd>{session.pricing}</dd>
          </div>
        )}
      </dl>
    </div>
  );
}

export function ClubDetails({
  club,
  classes,
}: {
  club: Club;
  classes: ClassDetails[];
}) {
  const instructors = [
    ...new Map(
      classes.flatMap((row) => row.instructors).map((i) => [i.id, i]),
    ).values(),
  ];
  return (
    <section className="wrap section club-details">
      <div className="space-y-8">
        {instructors.map((instructor) => (
          <div className="space-y-3" key={instructor.id}>
            <h2 className="label">Instructor</h2>
            <h3 className="subheading">{instructor.name}</h3>
            {instructor.grade && (
              <p className="text-accent">{instructor.grade}</p>
            )}
            {instructor.biography && <p>{instructor.biography}</p>}
          </div>
        ))}
        {(club.firstVisit || club.pricing) && (
          <div className="space-y-3">
            <h2 className="subheading">Your first visit</h2>
            {club.pricing && <p className="font-semibold">{club.pricing}</p>}
            {club.firstVisit && <p>{club.firstVisit}</p>}
          </div>
        )}
        {club.website && (
          <ActionLink href={club.website}>
            Visit {club.name} <ArrowUpRight size={20} aria-hidden />
          </ActionLink>
        )}
      </div>
      <div className="space-y-6">
        <h2 className="label">Weekly training</h2>
        {classes.map((details) => (
          <ClassFacts key={details.session.id} details={details} />
        ))}
        <ActionLink href="/timetable" variant="text">
          Full timetable <ArrowRight size={18} aria-hidden />
        </ActionLink>
      </div>
    </section>
  );
}

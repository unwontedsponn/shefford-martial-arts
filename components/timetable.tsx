import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ClassDetails } from "@/lib/directory";
import { weekdays } from "@/types";

export function TimeRange({ start, end }: { start: string; end: string }) {
  return (
    <span className="time-range">
      <time dateTime={start}>{start}</time>–<time dateTime={end}>{end}</time>
    </span>
  );
}

export function WeeklyList({
  classes,
  compact = false,
  example = false,
}: {
  classes: ClassDetails[];
  compact?: boolean;
  example?: boolean;
}) {
  const sorted = [...classes].sort(
    ({ session: a }, { session: b }) =>
      weekdays.indexOf(a.day) - weekdays.indexOf(b.day) ||
      a.start.localeCompare(b.start),
  );
  if (!sorted.length)
    return <p className="support">There are no published classes yet.</p>;
  return (
    <ul className="week">
      {sorted.map(({ session, discipline, venue, club }) => (
        <li key={session.id}>
          <Link href={example ? "#" + club.slug : "/clubs/" + club.slug}>
            <div>
              <strong>{session.day}</strong>
              <TimeRange {...session} />
            </div>
            <div>
              <strong>{discipline.name}</strong>
              <span>{club.name}</span>
            </div>
            <div>
              <strong>{venue.town}</strong>
              {!compact && <span>{venue.name}</span>}
            </div>
            <ArrowUpRight aria-hidden size={25} />
            {!compact && (
              <div className="class-notes">
                <span>
                  {[session.ages, session.level].filter(Boolean).join(" · ")}
                  {session.ageNote && ". " + session.ageNote}
                </span>
                {session.training && (
                  <span>
                    Training <TimeRange {...session.training} />
                  </span>
                )}
              </div>
            )}
          </Link>
        </li>
      ))}
    </ul>
  );
}

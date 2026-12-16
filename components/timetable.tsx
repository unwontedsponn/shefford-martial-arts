import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ClassDetails } from "@/lib/directory";
import { weekdays } from "@/types";
import { FilteredWeek } from "./filtered-week";

export function TimeRange({ start, end }: { start: string; end: string }) {
  return (
    <span className="time-range">
      <time dateTime={start}>{start}</time>–<time dateTime={end}>{end}</time>
    </span>
  );
}

export function WeekOverview({ classes }: { classes: ClassDetails[] }) {
  return (
    <ul className="overview">
      {weekdays.map((day) => {
        const rows = classes.filter(({ session }) => session.day === day);
        if (!rows.length) return null;
        return (
          <li key={day}>
            <strong>{day}</strong>
            <ul>
              {[...new Set(rows.map((row) => row.discipline.name))].map(
                (name) => {
                  const starts = rows
                    .filter((row) => row.discipline.name === name)
                    .map((row) => row.session.start);
                  return (
                    <li key={name}>
                      {name}{" "}
                      <span className="text-muted">
                        {[...new Set(starts)].join(", ")}
                      </span>
                    </li>
                  );
                },
              )}
            </ul>
          </li>
        );
      })}
    </ul>
  );
}

function ClassLink({
  details,
  compact,
  example,
}: {
  details: ClassDetails;
  compact: boolean;
  example: boolean;
}) {
  const { session, discipline, venue, club } = details;
  const audience = [session.ages, session.level].filter(Boolean).join(" · ");
  return (
    <Link href={(example ? "" : "/clubs/" + club.slug) + "#" + session.id}>
      <div>
        {compact ? (
          <strong>{session.day}</strong>
        ) : (
          <span className="sr-only">{session.day} </span>
        )}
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
      {(audience || session.note || (!compact && session.training)) && (
        <div className="class-notes">
          {audience && <span>{audience}</span>}
          {session.note && <span>{session.note}</span>}
          {!compact && session.training && (
            <span>
              Training <TimeRange {...session.training} />
            </span>
          )}
        </div>
      )}
    </Link>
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
  if (!classes.length)
    return <p className="support">There are no published classes yet.</p>;
  if (compact)
    return (
      <ul className="week">
        {classes.map((details) => (
          <li key={details.session.id}>
            <ClassLink details={details} compact example={example} />
          </li>
        ))}
      </ul>
    );
  // Keep the full directory and source notes on the server.
  return (
    <FilteredWeek
      rows={classes.map((details) => ({
        id: details.session.id,
        day: details.session.day,
        discipline: details.discipline.name,
        town: details.venue.town,
        link: <ClassLink details={details} compact={false} example={example} />,
      }))}
      example={example}
    />
  );
}

import { ArrowUpRight, MapPin } from "lucide-react";
import Link from "next/link";
import type { Discipline } from "@/types";

export function DisciplineList({
  items,
  heading: Heading = "h3",
}: {
  heading?: "h2" | "h3";
  items: { discipline: Discipline; location: string; href: string }[];
}) {
  return (
    <ul className="disciplines">
      {items.map(({ discipline, location, href }) => (
        <li key={discipline.id}>
          <Link href={href}>
            <div>
              <Heading className="discipline-name">{discipline.name}</Heading>
              <p className="support mt-2">Origin · {discipline.origin}</p>
            </div>
            <p className="discipline-description">{discipline.description}</p>
            {location && (
              <span className="discipline-location">
                <MapPin size={18} aria-hidden />
                {location}
              </span>
            )}
            <ArrowUpRight
              className="discipline-arrow"
              size={30}
              strokeWidth={1.6}
              aria-hidden
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}

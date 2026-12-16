export type Publication = {
  verification: "pending" | "demo" | "verified";
  publication: "draft" | "published";
};

type Media =
  | { kind: "photo"; src: string; alt: string }
  | { kind: "video"; src: string; captions: string; title: string };

type Provenance = {
  source?: {
    kind: "brief" | "club website" | "editorial";
    urls?: readonly string[];
  };
  instructorApproval?: "pending" | "approved";
};

type Entity = Publication &
  Provenance & {
    id: string;
    name: string;
    media?: Media[];
  };

type Contact = {
  email?: string;
  phone?: string;
  website?: string;
};

export type Discipline = Entity & {
  slug: string;
  origin: string;
  description: string;
  background?: string;
  practice?: string;
  newcomer?: string;
};

export type Club = Entity &
  Contact & {
    slug: string;
    introduction?: string;
    workingName?: boolean;
    firstVisit?: string;
    disciplineIds: string[];
    venueIds: string[];
    pricing?: string;
  };

export type Instructor = Entity &
  Contact & { clubIds: string[]; biography?: string; grade?: string };
export type Venue = Entity & Contact & { town: string; address?: string };
export const weekdays = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
] as const;

export type Session = Publication &
  Provenance & {
    id: string;
    day: (typeof weekdays)[number];
    start: string;
    end: string;
    clubId: string;
    disciplineId: string;
    venueId: string;
    instructorIds: string[];
    ages?: string;
    level?: string;
    note?: string;
    training?: { start: string; end: string };
    pricing?: string;
  };

export type Directory = {
  clubs: Club[];
  instructors: Instructor[];
  venues: Venue[];
  disciplines: Discipline[];
  sessions: Session[];
};

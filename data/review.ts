import type { Directory } from "../types/index";

const demo = { verification: "demo", publication: "draft" } as const;

// Illustrative style guide fixtures only. No contact routes or real personal details.
export const review: Directory = {
  disciplines: [
    {
      ...demo,
      id: "mt",
      slug: "muay-thai",
      name: "Muay Thai",
      origin: "Thailand",
      description:
        "A Thai striking art. Practice combines footwork, pad work and close-range partner drills.",
    },
    {
      ...demo,
      id: "jj",
      slug: "japanese-ju-jitsu",
      name: "Japanese Ju Jitsu",
      origin: "Japan",
      description:
        "A Japanese martial art that explores balance, movement and control through paired practice.",
    },
    {
      ...demo,
      id: "tk",
      slug: "taekwondo",
      name: "Taekwondo",
      origin: "Korea",
      description:
        "Patterns, footwork and partner exercises bring coordination and timing together.",
    },
  ],
  clubs: [
    {
      ...demo,
      id: "one",
      name: "Example town club",
      slug: "example-one",
      disciplineIds: ["mt"],
      venueIds: ["a"],
    },
    {
      ...demo,
      id: "two",
      name: "Example village club",
      slug: "example-two",
      disciplineIds: ["jj"],
      venueIds: ["b"],
    },
    {
      ...demo,
      id: "three",
      slug: "example-three",
      name: "Example community club",
      disciplineIds: ["tk", "mt"],
      venueIds: ["c", "a"],
    },
  ],
  instructors: [
    { ...demo, id: "first", name: "Instructor A", clubIds: ["one"] },
    { ...demo, id: "second", name: "Instructor B", clubIds: ["two"] },
  ],
  venues: [
    { ...demo, id: "a", name: "Example hall A", town: "Shefford" },
    { ...demo, id: "b", name: "Example hall B", town: "Clifton" },
    { ...demo, id: "c", name: "Example hall C", town: "Campton" },
  ],
  sessions: [
    {
      ...demo,
      id: "mon-a",
      day: "Monday",
      start: "18:00",
      end: "19:00",
      clubId: "one",
      disciplineId: "mt",
      venueId: "a",
      instructorIds: ["first"],
      ages: "Adults",
      level: "Beginners",
    },
    {
      ...demo,
      id: "mon-b",
      day: "Monday",
      start: "19:30",
      end: "20:30",
      clubId: "two",
      disciplineId: "jj",
      venueId: "b",
      instructorIds: ["second"],
      ages: "Adults",
      level: "All levels",
    },
    {
      ...demo,
      id: "wed-c",
      day: "Wednesday",
      start: "17:00",
      end: "18:00",
      clubId: "three",
      disciplineId: "mt",
      venueId: "c",
      instructorIds: [],
      ages: "Juniors",
    },
    {
      ...demo,
      id: "sat-a",
      day: "Saturday",
      start: "10:00",
      end: "11:30",
      clubId: "three",
      disciplineId: "tk",
      venueId: "a",
      instructorIds: [],
      level: "All levels",
    },
  ],
};

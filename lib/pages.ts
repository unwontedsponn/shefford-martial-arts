import { directory } from "./content";
import { home, sections, siteName, type Page } from "./site-config";
import type { Club, Discipline } from "@/types";

// Detail metadata always comes from the same filtered entities as the visible page.
export function clubPage(club: Club): Page {
  return {
    ...club,
    path: "/clubs/" + club.slug,
    title: club.name + " | " + siteName,
    description:
      club.introduction ?? "Class information for " + club.name + ".",
  };
}

export function disciplinePage(discipline: Discipline): Page {
  return {
    ...discipline,
    path: "/disciplines/" + discipline.slug,
    title: discipline.name + " | " + siteName,
  };
}

export const pages = [
  home,
  ...Object.values(sections),
  ...directory.disciplines.map(disciplinePage),
  ...directory.clubs.map(clubPage),
];

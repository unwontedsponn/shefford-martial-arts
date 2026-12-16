import type { Publication } from "../types/index";

export const siteName = "Shefford Martial Arts";

export type Page = Publication & {
  path: string;
  title: string;
  description: string;
};

export const home: Page = {
  path: "/",
  title: siteName + " | Local Clubs & Classes",
  description:
    "Discover martial arts classes in Shefford and the surrounding villages. Explore local clubs, disciplines, training times and information for beginners.",
  verification: "pending",
  publication: "draft",
};

function section(path: string, title: string, description: string): Page {
  return {
    path,
    title: title + " | " + siteName,
    description,
    verification: "pending",
    publication: "draft",
  };
}

export const sections = {
  disciplines: section(
    "/disciplines",
    "Disciplines",
    "Compare ways to practise martial arts and discover what a first class might involve in Shefford and the surrounding villages.",
  ),
  clubs: section(
    "/clubs",
    "Local clubs",
    "Find independent clubs in Shefford and the surrounding villages, meet their instructors and check arrangements for a visit.",
  ),
  timetable: section(
    "/timetable",
    "Weekly timetable",
    "Check class days, times and venues for martial arts training in Shefford and the surrounding villages, Bedfordshire.",
  ),
  beginners: section(
    "/getting-started",
    "Getting started",
    "A guide to choosing a local martial art, what to wear and what to ask before your first class.",
  ),
  about: section(
    "/about",
    "About the project",
    "Why this Bedfordshire guide brings independent martial arts clubs together and how each club runs its own classes.",
  ),
};

export function launchOrigin(env: NodeJS.ProcessEnv) {
  if (
    env.NODE_ENV !== "production" ||
    env.SITE_ENV !== "production" ||
    env.ENABLE_INDEXING !== "true" ||
    env.PRIVATE_REVIEW === "true" ||
    (env.VERCEL_ENV && env.VERCEL_ENV !== "production") ||
    !env.SITE_URL ||
    !URL.canParse(env.SITE_URL)
  )
    return;
  const url = new URL(env.SITE_URL);
  if (
    url.protocol !== "https:" ||
    url.href !== url.origin + "/" ||
    url.username ||
    url.password ||
    !url.hostname.includes(".") ||
    /\.(localhost|example|test|invalid)$|^([0-9.]+)$/.test(url.hostname)
  )
    return;
  return url.origin;
}

export const origin = launchOrigin(process.env);

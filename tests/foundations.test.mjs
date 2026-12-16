import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { listings } from "../data/listings.ts";
import {
  privateReview,
  classDetails,
  disciplineRows,
} from "../lib/directory.ts";
import { review } from "../data/review.ts";
import { publicDirectory, resolveSession } from "../lib/directory.ts";
import { home, launchOrigin } from "../lib/site-config.ts";
import { canonical, pageMetadata, websiteJsonLd } from "../lib/seo.ts";

const approved = {
  instructorApproval: "approved",
  verification: "verified",
  publication: "published",
};
const production = {
  NODE_ENV: "production",
  SITE_ENV: "production",
  ENABLE_INDEXING: "true",
  SITE_URL: "https://example.org/",
};

test("review fixtures cannot be published accidentally", () => {
  const filtered = publicDirectory(review);
  for (const items of Object.values(filtered)) assert.deepEqual(items, []);
  for (const session of review.sessions)
    assert.ok(resolveSession(review, session));
});

test("classes require published, linked entities", () => {
  const data = structuredClone(review);
  for (const items of Object.values(data))
    for (const item of items) Object.assign(item, approved);
  assert.equal(publicDirectory(data).sessions.length, 2);
  for (const key of Object.keys(data)) {
    const copy = structuredClone(data);
    copy[key][0].verification = "pending";
    assert.equal(publicDirectory(copy).sessions.length, 1, key);
    copy[key][0].verification = "verified";
    copy[key][0].publication = "draft";
    assert.equal(publicDirectory(copy).sessions.length, 1, key);
  }
  data.sessions[0].instructorIds = ["second"];
  assert.equal(publicDirectory(data).sessions.length, 1);
  data.instructors[1].clubIds.push("one");
  assert.equal(publicDirectory(data).sessions.length, 2);
  data.sessions[0].venueId = "b";
  assert.equal(publicDirectory(data).sessions.length, 1);
});

test("indexing requires explicit production settings with a bare HTTPS origin", () => {
  assert.equal(launchOrigin(production), "https://example.org");
  for (const override of [
    { NODE_ENV: "development" },
    { SITE_ENV: "preview" },
    { VERCEL_ENV: "preview" },
    { ENABLE_INDEXING: undefined },
    { PRIVATE_REVIEW: "true" },
    { SITE_ENV: undefined },
    { SITE_URL: undefined },
    { SITE_URL: "bad url" },
    { SITE_URL: "http://example.org" },
    { SITE_URL: "https://localhost" },
    { SITE_URL: "https://example.org/preview" },
    { SITE_URL: "https://user@example.org" },
  ])
    assert.equal(launchOrigin({ ...production, ...override }), undefined);
});

test("only verified public paths receive canonical URLs", () => {
  const base = launchOrigin(production);
  const page = { ...home, ...approved };
  assert.equal(canonical(page, base), production.SITE_URL);
  assert.equal(
    canonical({ ...page, path: "/clubs/test" }, base),
    production.SITE_URL + "clubs/test",
  );
  for (const changes of [
    { publication: "draft" },
    { verification: "demo" },
    { verification: "pending" },
    { path: "/style-guide" },
    { path: "//elsewhere.org" },
    { path: "/../index" },
  ]) {
    assert.equal(canonical({ ...page, ...changes }, base), undefined);
  }
  const draft = { ...page, verification: "pending", title: "Private" };
  assert.deepEqual(pageMetadata(draft).robots, { index: false, follow: false });
  assert.equal(pageMetadata(draft).openGraph, undefined);
  assert.equal(websiteJsonLd(draft), undefined);
});

test("launch metadata and WebSite JSON-LD use the same canonical URL", () => {
  const page = { ...home, ...approved };
  const base = launchOrigin(production);
  const meta = pageMetadata(page, base);
  const schema = JSON.parse(websiteJsonLd(page, base));
  assert.equal(meta.robots.index, true);
  assert.equal(meta.alternates.canonical, production.SITE_URL);
  assert.equal(meta.openGraph.url, schema.url);
  assert.equal(meta.twitter.title, meta.title);
  assert.equal(schema["@type"], "WebSite");
});

test("semantic text, focus and control colours meet AA contrast thresholds", () => {
  const css = readFileSync(
    new URL("../app/globals.css", import.meta.url),
    "utf8",
  );
  const tokens = Object.fromEntries(
    [...css.matchAll(/--([\w-]+):\s*(#[\da-f]{6}|var\(--[\w-]+\));/gi)].map(
      (m) => [m[1], m[2]],
    ),
  );
  function luminance(name) {
    const value = tokens[name];
    if (value.startsWith("var")) return luminance(value.slice(6, -1));
    const [r, g, b] = value
      .slice(1)
      .match(/../g)
      .map((pair) => {
        const c = parseInt(pair, 16) / 255;
        return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
      });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }
  function check(a, b, minimum = 4.5) {
    const x = luminance(a),
      y = luminance(b);
    const ratio = (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
    assert.ok(ratio >= minimum, `${a} / ${b}: ${ratio}`);
  }
  for (const surface of ["page", "surface", "secondary"]) {
    for (const text of [
      "foreground",
      "muted",
      "accent",
      "success",
      "warning",
      "error",
    ])
      check(text, surface);
    for (const line of ["control", "focus"]) check(line, surface, 3);
  }
  for (const dark of ["accent", "hover", "pressed", "foreground"])
    check("on-accent", dark);
  check("taupe", "foreground");
});

test("source checks and instructor approval are independent", () => {
  assert.equal(
    listings.clubs.find((c) => c.id === "enso").verification,
    "verified",
  );
  const copy = structuredClone(listings);
  for (const items of Object.values(copy))
    for (const item of items)
      Object.assign(item, {
        verification: "verified",
        publication: "published",
      });
  for (const key of ["clubs", "venues", "instructors", "sessions"])
    assert.deepEqual(publicDirectory(copy)[key], []);
  for (const items of Object.values(copy))
    for (const item of items) Object.assign(item, approved);
  assert.equal(publicDirectory(copy).sessions.length, 2);
  delete copy.sessions[0].instructorApproval;
  assert.equal(publicDirectory(copy).sessions.length, 1);
});

test("draft review is explicit outside local development and cannot enable launch", () => {
  const preview = {
    NODE_ENV: "production",
    SITE_ENV: "preview",
    PRIVATE_REVIEW: "true",
  };
  assert.equal(privateReview({ NODE_ENV: "development" }), true);
  assert.equal(privateReview(preview), true);
  assert.equal(launchOrigin(preview), undefined);
  for (const overrides of [
    { SITE_ENV: undefined },
    { PRIVATE_REVIEW: "false" },
    { SITE_ENV: "production" },
    { VERCEL_ENV: "production" },
    { ENABLE_INDEXING: "true" },
  ]) {
    assert.equal(privateReview({ ...preview, ...overrides }), false);
  }
});

test("review classes resolve the two listings, keeping training and session times distinct", () => {
  const rows = classDetails(listings);
  assert.deepEqual(
    rows.map(({ session, venue }) => [
      session.day,
      venue.town,
      session.start,
      session.end,
    ]),
    [
      ["Monday", "Shefford", "18:30", "19:30"],
      ["Tuesday", "Clifton", "19:30", "21:30"],
    ],
  );
  assert.deepEqual(rows[1].session.training, { start: "19:45", end: "21:15" });
  assert.equal(rows[0].session.level, undefined);
  assert.equal(rows[0].club.website, undefined);
  assert.equal(rows[1].club.website, "https://www.enso-jujitsu.co.uk/");
  assert.deepEqual(
    disciplineRows(listings, [...rows, ...rows]).map((item) => item.location),
    ["Shefford", "Clifton"],
  );
  for (const items of Object.values(publicDirectory(listings)))
    assert.deepEqual(items, []);
});

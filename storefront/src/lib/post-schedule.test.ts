import { test } from "node:test";
import assert from "node:assert/strict";
import { isPublished, unlinkSlugs } from "./post-schedule.ts";

const post = { datePublished: "2027-01-01T06:30:00.000Z" };

test("a post is hidden until its publishing time and visible from then on", () => {
  assert.equal(isPublished(post, new Date("2027-01-01T06:29:59.000Z")), false);
  assert.equal(isPublished(post, new Date("2027-01-01T06:30:00.000Z")), true);
  assert.equal(isPublished(post, new Date("2027-02-01T00:00:00.000Z")), true);
});

test("a link to a hidden post becomes plain text and other links stay", () => {
  const text = "Read [cats](/cats), [cats guide](/cats-guide) and [CDC](https://www.cdc.gov/cats).";
  assert.equal(
    unlinkSlugs(text, new Set(["cats"])),
    "Read cats, [cats guide](/cats-guide) and [CDC](https://www.cdc.gov/cats).",
  );
});

test("a link with an anchor to a hidden post is also removed", () => {
  assert.equal(unlinkSlugs("See [gaps](/cats#gaps).", new Set(["cats"])), "See gaps.");
});

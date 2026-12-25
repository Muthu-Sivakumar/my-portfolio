// Data check: confirms portfolio.template.json has every field the pages
// and cards need. Run with: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const data = JSON.parse(
  readFileSync(new URL("../data/portfolio.template.json", import.meta.url), "utf8"),
);

// Dates look like "2025 Jan - 2026 Mar", or a single "2024 Mar".
const DATE_PATTERN = /^\d{4} [A-Z][a-z]{2}( - \d{4} [A-Z][a-z]{2})?$/;

const isNonEmptyString = (v) => typeof v === "string" && v.trim().length > 0;
const isHttpUrl = (v) => typeof v === "string" && /^https?:\/\//.test(v);
const wordCount = (v) => v.trim().split(/\s+/).length;

const cardChecks = {
  id: isNonEmptyString,
  title: isNonEmptyString,
  dates: (v) => typeof v === "string" && DATE_PATTERN.test(v),
  imageUrl: isNonEmptyString,
  descriptionPhrase: (v) => isNonEmptyString(v) && wordCount(v) >= 2 && wordCount(v) <= 3,
  description: isNonEmptyString,
  tags: (v) => Array.isArray(v) && v.length > 0 && v.every(isNonEmptyString),
  writeupUrl: isHttpUrl,
};

test("about section has name, welcome, sections, and closing", () => {
  for (const field of ["name", "welcome", "closing"]) {
    assert.ok(isNonEmptyString(data.about?.[field]), `about.${field} is missing or empty`);
  }
  // May be empty while the image is still a blank space.
  assert.equal(typeof data.about?.imageUrl, "string", "about.imageUrl must be a string");
  assert.ok(data.about?.sections?.length > 0, "about.sections is missing or empty");
  data.about.sections.forEach((section, i) => {
    assert.ok(isNonEmptyString(section.heading), `about.sections[${i}].heading is missing`);
    assert.ok(
      section.paragraphs?.length > 0 && section.paragraphs.every(isNonEmptyString),
      `about.sections[${i}].paragraphs is missing or empty`,
    );
  });
});

test("contact section has email, LinkedIn, GitHub, and X", () => {
  assert.ok(/.+@.+\..+/.test(data.contact?.email ?? ""), "contact.email is not an email address");
  for (const field of ["linkedin", "github", "x"]) {
    assert.ok(isHttpUrl(data.contact?.[field]), `contact.${field} must be an http(s) URL`);
  }
});

for (const section of ["fullStack", "research"]) {
  test(`work.${section} is a list of cards`, () => {
    assert.ok(Array.isArray(data.work?.[section]), `work.${section} must be an array`);
  });

  (data.work?.[section] ?? []).forEach((card, index) => {
    test(`work.${section}[${index}] (${card.title ?? "untitled"}) has all card fields`, () => {
      for (const [field, check] of Object.entries(cardChecks)) {
        assert.ok(check(card[field]), `work.${section}[${index}].${field} is missing or invalid`);
      }
    });
  });
}

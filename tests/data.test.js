// Data check: confirms portfolio.template.json has every field the pages
// and cards need. Run with: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const data = JSON.parse(
  readFileSync(new URL("../data/portfolio.template.json", import.meta.url), "utf8"),
);

// Dates look like "2025 Jan - 2026 Mar", "2025 Jan - Present", or a single "2024 Mar".
const MONTH = "(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)";
const DATE_PATTERN = new RegExp(`^\\d{4} ${MONTH}( - (\\d{4} ${MONTH}|Present))?$`);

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
  status: (v) => ["live", "in-progress", "completed"].includes(v),
  tags: (v) => Array.isArray(v) && v.length > 0 && v.length <= 3 && v.every(isNonEmptyString),
};

// Links are left out until they have somewhere to go.
const OPTIONAL_LINKS = ["liveUrl", "sourceUrl", "writeupUrl"];

test("about section has name, welcome, and sections", () => {
  for (const field of ["name", "welcome"]) {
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
      for (const field of OPTIONAL_LINKS) {
        assert.ok(
          card[field] === undefined || isHttpUrl(card[field]),
          `work.${section}[${index}].${field} must be an http(s) URL`,
        );
      }
      assert.ok(
        card.videoUrl === undefined || isNonEmptyString(card.videoUrl),
        `work.${section}[${index}].videoUrl is empty`,
      );
      assert.ok(card.status !== "live" || card.liveUrl, `work.${section}[${index}] is live but has no liveUrl`);
    });
  });
}

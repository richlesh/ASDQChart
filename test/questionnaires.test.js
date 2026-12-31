const test = require("node:test");
const assert = require("node:assert/strict");
const { BUILTIN, scoreQuestionnaire, validatePack, chartPayload } = require("../questionnaires");

const aq = BUILTIN.aq50;
const all = (n, v) => Array(n).fill(v);
const OPTS = () => [{ label: "a", points: 3 }, { label: "b", points: 2 }, { label: "c", points: 1 }, { label: "d", points: 0 }];

test("AQ key: 50 items, 5 domains of 10, each item once, 24 agree-keyed", () => {
  const items = aq.domains.flatMap((d) => d.items);
  assert.equal(aq.domains.length, 5);
  assert.ok(aq.domains.every((d) => d.items.length === 10));
  assert.deepEqual([...items].sort((a, b) => a - b), Array.from({ length: 50 }, (_, i) => i + 1));
  assert.equal(aq.scoring.agreeKeyed.length, 24);
});

test("AQ: autistic-direction answers score 50, opposite 0, strength ignored", () => {
  const key = new Set(aq.scoring.agreeKeyed);
  const hi = Array.from({ length: 50 }, (_, i) => (key.has(i + 1) ? 1 : 4));
  const hi2 = Array.from({ length: 50 }, (_, i) => (key.has(i + 1) ? 2 : 3));
  const lo = Array.from({ length: 50 }, (_, i) => (key.has(i + 1) ? 4 : 1));
  assert.equal(scoreQuestionnaire(aq, hi).total, 50);
  assert.equal(scoreQuestionnaire(aq, hi2).total, 50);
  assert.equal(scoreQuestionnaire(aq, lo).total, 0);
  assert.ok(scoreQuestionnaire(aq, hi).domains.every((d) => d.score === 10));
});

test("AQ: unanswered items are not scored", () => {
  const r = scoreQuestionnaire(aq, all(50, 0));
  assert.equal(r.total, 0);
  assert.equal(r.answered, 0);
  assert.equal(r.complete, false);
});

test("RAADS-14: item 6 is reverse scored, max 42", () => {
  const d = BUILTIN.raads14;
  assert.equal(scoreQuestionnaire(d, all(14, 1)).total, 13 * 3); // item 6 answered "true now and young" scores 0
  const a = all(14, 1); a[5] = 4; // "never true" on the reverse item scores 3
  assert.equal(scoreQuestionnaire(d, a).total, 42);
  assert.equal(scoreQuestionnaire(d, a).max, 42);
});

test("validatePack: overlay needs exact item count and known id", () => {
  assert.throws(() => validatePack({ questionnaire: "aq50", items: ["a"] }), /exactly 50/);
  assert.throws(() => validatePack({ questionnaire: "nope", items: [] }), /unknown/);
  const ok = validatePack({ questionnaire: "raads14", items: all(14, "x") });
  assert.equal(ok.items.length, 14);
  assert.equal(ok.scoring.reverse[0], 6);
});

test("validatePack: full pack (RAADS-R style) validates and scores", () => {
  const def = validatePack({
    id: "raads-r", name: "RAADS-R", itemCount: 4, options: OPTS(), reverse: [2],
    domains: [{ name: "A", items: [1, 2] }, { name: "B", items: [3, 4] }], cutoff: { value: 3 },
  });
  const r = scoreQuestionnaire(def, [1, 4, 2, 0]);
  assert.deepEqual(r.domains.map((d) => d.score), [6, 2]);
  assert.equal(r.max, 12);
});

test("validatePack rejects bad input", () => {
  const base = { id: "x", name: "X", itemCount: 2, options: OPTS() };
  for (const bad of [null, [], "s", { ...base, id: "ASDQ" }, { ...base, id: "aq50" }, { ...base, itemCount: 0 },
    { ...base, options: [{ label: "a", points: 1 }] }, { ...base, reverse: [3] },
    { ...base, domains: [{ name: "A", items: [1] }] },
    { ...base, domains: [{ name: "A", items: [1, 2] }, { name: "B", items: [2] }] },
    { ...base, items: ["only one"] }, { ...base, items: [1, 2] }, { ...base, items: ["x".repeat(2000), "y"] }]) {
    assert.throws(() => validatePack(bad), /Invalid questionnaire file/);
  }
});

test("chartPayload normalises to the 0-5 axis", () => {
  const p = chartPayload(BUILTIN.raads14, all(14, 1));
  assert.equal(p.scores.Total, (39 / 42) * 5);
  assert.equal(p.meta.display.Total, "39/42");
  assert.match(p.meta.subtitle, /cut-off 14/);
  assert.equal(p.questions.length, 14);
});

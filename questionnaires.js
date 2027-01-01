// Clinical questionnaire definitions and scoring. Pure module: no electron, no fs.
//
// LICENSING: this file holds scoring keys only, never item text. Item text ships separately in
// items/<id>.txt (loaded by bundled-items.js). The AQ-50 is copyrighted by the Autism Research
// Centre, which asks that it not be modified; its use here depends on their permission.
// Users can still import their own items file (see validatePack).
//
// Answers are 1-based option indexes; 0 means unanswered.

const PALETTE = ["#e53935", "#00bcd4", "#fdd835", "#7c4dff", "#76ff03", "#ff9800", "#2196f3", "#9c27b0", "#4caf50", "#9e9e9e"];
const MAX_ITEMS = 200;
const MAX_TEXT = 1000;

const AQ_OPTIONS = [
  { label: "Definitely agree" },
  { label: "Slightly agree" },
  { label: "Slightly disagree" },
  { label: "Definitely disagree" },
];

// Baron-Cohen et al. 2001. UNVERIFIED against the ARC scoring sheet: check before release.
const AQ_AGREE_KEYED = [2, 4, 5, 6, 7, 9, 12, 13, 16, 18, 19, 20, 21, 22, 23, 26, 33, 35, 39, 41, 42, 43, 45, 46];
const AQ_DOMAINS = [
  ["Social Skill", [1, 11, 13, 15, 22, 36, 44, 45, 47, 48]],
  ["Attention Switching", [2, 4, 10, 16, 25, 32, 34, 37, 43, 46]],
  ["Attention to Detail", [5, 6, 9, 12, 19, 23, 28, 29, 30, 49]],
  ["Communication", [7, 17, 18, 26, 27, 31, 33, 35, 38, 39]],
  ["Imagination", [3, 8, 14, 20, 21, 24, 40, 41, 42, 50]],
];

const RAADS_OPTIONS = [
  { label: "True now and when I was young", points: 3 },
  { label: "True only now", points: 2 },
  { label: "True only when I was young", points: 1 },
  { label: "Never true", points: 0 },
];

function domainsFrom(list) {
  return list.map(([name, items], i) => ({ name, items, color: PALETTE[i % PALETTE.length] }));
}

const BUILTIN = {
  aq50: {
    id: "aq50",
    name: "AQ-50 (Autism-Spectrum Quotient)",
    shortName: "AQ-50",
    citation: "Baron-Cohen S, et al. J Autism Dev Disord 2001;31:5-17. Form: Autism Research Centre, Cambridge.",
    attribution: "AQ-50 (Autism-Spectrum Quotient). Copyright \u00a9 Autism Research Centre, University of Cambridge. Baron-Cohen S, Wheelwright S, Skinner R, Martin J, Clubley E. The Autism-Spectrum Quotient (AQ): evidence from Asperger syndrome/high-functioning autism, males and females, scientists and mathematicians. J Autism Dev Disord 2001;31:5-17.",
    licenseNote: "Items are copyrighted by the Autism Research Centre and may not be modified. Enter answers from your own copy of the form, or import your own items file.",
    itemCount: 50,
    options: AQ_OPTIONS,
    scoring: { mode: "binary-direction", agreeKeyed: AQ_AGREE_KEYED },
    domains: domainsFrom(AQ_DOMAINS),
    cutoff: { value: 32, note: "32+ is the original research cut-off; 26+ is often used for screening." },
  },
  raads14: {
    id: "raads14",
    name: "RAADS-14 Screen",
    shortName: "RAADS-14",
    citation: "Eriksson JM, Andersen LM, Bejerot S. Mol Autism 2013;4:49. Abridged from Ritvo et al. 2011 (RAADS-R).",
    attribution: "RAADS-14 Screen. Eriksson JM, Andersen LM, Bejerot S. RAADS-14 Screen: validity of a screening tool for autism spectrum disorder in an adult psychiatric population. Mol Autism 2013;4:49 (open access, \u00a9 the authors). Abridged from the RAADS-R: Ritvo RA, et al. J Autism Dev Disord 2011;41:1076-1089.",
    licenseNote: "Item text is not bundled (licence not verified). Enter answers from your own copy, or import your own items file.",
    itemCount: 14,
    options: RAADS_OPTIONS,
    scoring: { mode: "sum", reverse: [6] },
    // shortcut: factor map (mentalizing / social anxiety / sensory) not verified; one total domain. A pack can add domains.
    domains: domainsFrom([["Total", Array.from({ length: 14 }, (_, i) => i + 1)]]),
    cutoff: { value: 14, note: "14+ suggests a fuller evaluation may be worthwhile (97% sensitivity, 46-64% specificity in the validation study)." },
  },
};

function maxItemPoints(def) {
  if (def.scoring.mode === "binary-direction") return 1;
  return Math.max(...def.options.map((o) => o.points));
}

function itemPoints(def, item, answer) {
  if (!answer || answer < 1 || answer > def.options.length) return null;
  const s = def.scoring;
  if (s.mode === "binary-direction") {
    const agree = answer <= def.options.length / 2;
    return (s.agreeKeyed.includes(item) ? agree : !agree) ? 1 : 0;
  }
  const pts = def.options.map((o) => o.points);
  const p = def.options[answer - 1].points;
  return (s.reverse || []).includes(item) ? Math.max(...pts) + Math.min(...pts) - p : p;
}

// answers: array of 1-based option indexes (0/undefined = unanswered), item n at index n-1.
function scoreQuestionnaire(def, answers) {
  const per = maxItemPoints(def);
  const domains = def.domains.map((d) => {
    let score = 0, answered = 0;
    for (const item of d.items) {
      const p = itemPoints(def, item, answers[item - 1]);
      if (p !== null) { score += p; answered++; }
    }
    return { name: d.name, color: d.color, score, answered, count: d.items.length, max: d.items.length * per };
  });
  const total = domains.reduce((a, d) => a + d.score, 0);
  const answered = domains.reduce((a, d) => a + d.answered, 0);
  const max = domains.reduce((a, d) => a + d.max, 0);
  return { domains, total, max, answered, count: def.itemCount, complete: answered === def.itemCount, cutoff: def.cutoff || null };
}

function fail(msg) { throw new Error("Invalid questionnaire file: " + msg); }
function isIndexList(a, n) {
  return Array.isArray(a) && a.length <= n && a.every((x) => Number.isInteger(x) && x >= 1 && x <= n);
}

// Validates untrusted JSON and returns a definition ready to use.
//  - Overlay pack: {"questionnaire":"aq50","items":["text",...]} adds item text to a built-in key.
//  - Full pack: {"id","name","itemCount","options":[{"label","points"}],"items":[...],"reverse":[n],
//    "domains":[{"name","items":[n]}],"cutoff":{"value","note"}} defines a new sum-scored instrument.
function validatePack(obj, builtin = BUILTIN) {
  if (!obj || typeof obj !== "object" || Array.isArray(obj)) fail("expected a JSON object");
  const items = obj.items;
  if (items !== undefined && (!Array.isArray(items) || items.length > MAX_ITEMS ||
      items.some((t) => typeof t !== "string" || t.length > MAX_TEXT))) fail("items must be an array of short strings");
  if (obj.questionnaire !== undefined) {
    const base = builtin[obj.questionnaire];
    if (!base) fail(`unknown questionnaire "${String(obj.questionnaire).slice(0, 40)}"`);
    if (!items || items.length !== base.itemCount) fail(`${base.shortName} needs exactly ${base.itemCount} items`);
    return { ...base, items: items.slice(), imported: true };
  }
  const id = obj.id;
  if (typeof id !== "string" || !/^[a-z0-9][a-z0-9-]{0,39}$/.test(id) || id === "asdq" || builtin[id]) fail("id must be a new lowercase slug");
  if (typeof obj.name !== "string" || !obj.name || obj.name.length > 80) fail("name is required (max 80 chars)");
  const n = obj.itemCount;
  if (!Number.isInteger(n) || n < 1 || n > MAX_ITEMS) fail(`itemCount must be 1-${MAX_ITEMS}`);
  if (items && items.length !== n) fail("items length must equal itemCount");
  if (!Array.isArray(obj.options) || obj.options.length < 2 || obj.options.length > 9 ||
      obj.options.some((o) => !o || typeof o.label !== "string" || o.label.length > 80 || !Number.isFinite(o.points))) {
    fail("options must be 2-9 entries of {label, points}");
  }
  const reverse = obj.reverse ?? [];
  if (!isIndexList(reverse, n)) fail("reverse must list item numbers");
  const rawDomains = obj.domains ?? [{ name: "Total", items: Array.from({ length: n }, (_, i) => i + 1) }];
  if (!Array.isArray(rawDomains) || rawDomains.length < 1 || rawDomains.length > 12) fail("domains must be 1-12 entries");
  const seen = new Set();
  for (const d of rawDomains) {
    if (!d || typeof d.name !== "string" || !d.name || d.name.length > 60 || !isIndexList(d.items, n) || !d.items.length) fail("each domain needs a name and item numbers");
    for (const it of d.items) { if (seen.has(it)) fail(`item ${it} is in two domains`); seen.add(it); }
  }
  if (seen.size !== n) fail("every item must belong to exactly one domain");
  let cutoff = null;
  if (obj.cutoff !== undefined) {
    if (!obj.cutoff || !Number.isFinite(obj.cutoff.value)) fail("cutoff.value must be a number");
    cutoff = { value: obj.cutoff.value, note: String(obj.cutoff.note || "").slice(0, 300) };
  }
  return {
    id, name: obj.name, shortName: obj.shortName ? String(obj.shortName).slice(0, 20) : obj.name,
    citation: String(obj.citation || "").slice(0, 300),
    licenseNote: "User-supplied definition.",
    itemCount: n,
    options: obj.options.map((o) => ({ label: o.label, points: o.points })),
    scoring: { mode: "sum", reverse },
    domains: rawDomains.map((d, i) => ({ name: d.name, items: d.items, color: PALETTE[i % PALETTE.length] })),
    cutoff, items: items ? items.slice() : undefined, imported: true,
  };
}

// Chart metadata consumed by chart.html / radar.html. Scores are normalised to the
// charts' existing 0-5 axis; `display` is the text shown on bars.
function chartPayload(def, answers) {
  const r = scoreQuestionnaire(def, answers);
  const per = maxItemPoints(def);
  const scores = {}, display = {}, colors = {};
  for (const d of r.domains) {
    scores[d.name] = d.max ? (d.score / d.max) * 5 : 0;
    display[d.name] = `${d.score}/${d.max}`;
    colors[d.name] = d.color;
  }
  const questions = [];
  for (const d of def.domains) {
    for (const item of d.items) {
      const p = itemPoints(def, item, answers[item - 1]);
      questions.push({ item, domain: d.name, value: p === null ? 0 : (p / per) * 5 });
    }
  }
  const cut = r.cutoff ? ` (cut-off ${r.cutoff.value})` : "";
  return {
    scores, questions, overall: 0,
    meta: {
      title: `${def.shortName} Results`,
      subtitle: `Total ${r.total}/${r.max}${cut}${r.complete ? "" : ` - ${r.answered}/${r.count} answered`}`,
      domainOrder: r.domains.map((d) => d.name), colors, display, lowLabel: "0", highLabel: String(r.max),
    },
  };
}

module.exports = { BUILTIN, PALETTE, scoreQuestionnaire, validatePack, chartPayload };

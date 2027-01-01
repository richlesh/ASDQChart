// Loads the item text shipped in items/<id>.txt (one item per line) for built-in questionnaires.
// Kept apart from questionnaires.js, which stays a pure scoring module.
const fs = require("fs");
const path = require("path");
const { BUILTIN } = require("./questionnaires");

function parseItems(text) {
  return text.split(/\r?\n/).map((l) => l.replace(/^\s*\d+\s*[.)]\s*/, "").trim()).filter(Boolean);
}

// Returns built-in definitions with item text attached where a file with the right item count exists.
function withBundledItems(dir = path.join(__dirname, "items")) {
  const out = {};
  for (const [id, def] of Object.entries(BUILTIN)) {
    out[id] = def;
    try {
      const items = parseItems(fs.readFileSync(path.join(dir, id + ".txt"), "utf8"));
      if (items.length === def.itemCount) out[id] = { ...def, items, bundled: true };
    } catch { /* no bundled text: items appear as numbers */ }
  }
  return out;
}

module.exports = { parseItems, withBundledItems };

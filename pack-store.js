// Stores user-supplied questionnaire files (items text / custom definitions) locally,
// owner-only, under ~/.config/glowingcat/asdq-chart-packs/. Nothing is fetched from the network.
const fs = require("fs");
const path = require("path");
const { ensureConfigDir, writeConfigFile } = require("./config-paths");
const { validatePack, BUILTIN } = require("./questionnaires");

const MAX_BYTES = 256 * 1024;

function packDir() {
  const dir = path.join(ensureConfigDir(), "asdq-chart-packs");
  fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
  return dir;
}

// A pack is stored under the id of the instrument it defines or overlays.
// A .txt file holds one item per line (blank lines ignored, leading "12." / "12)" numbering
// stripped) and applies to targetId, the built-in questionnaire currently selected.
function parseTextItems(text, targetId) {
  const items = text.split(/\r?\n/).map((l) => l.replace(/^\s*\d+\s*[.)]\s*/, "").trim()).filter(Boolean);
  return { questionnaire: targetId, items };
}

function importPackFile(file, targetId) {
  if (fs.statSync(file).size > MAX_BYTES) throw new Error("Invalid questionnaire file: larger than 256 KB");
  const raw = fs.readFileSync(file, "utf8");
  let obj;
  if (/\.txt$/i.test(file)) {
    if (!BUILTIN[targetId] || targetId === "asdq") throw new Error("Choose AQ-50 or RAADS-14 in the Questionnaire list before importing a text file.");
    obj = parseTextItems(raw, targetId);
  } else {
    try { obj = JSON.parse(raw); } catch { throw new Error("Invalid questionnaire file: not valid JSON"); }
  }
  const def = validatePack(obj);
  writeConfigFile(path.join(packDir(), def.id + ".json"), JSON.stringify(obj, null, 2));
  return def;
}

function listPacks() {
  const out = [];
  for (const f of fs.readdirSync(packDir())) {
    if (!f.endsWith(".json")) continue;
    try { out.push(validatePack(JSON.parse(fs.readFileSync(path.join(packDir(), f), "utf8")))); } catch {}
  }
  return out;
}

function removePack(id) {
  if (!/^[a-z0-9][a-z0-9-]{0,39}$/.test(id)) return;
  try { fs.unlinkSync(path.join(packDir(), id + ".json")); } catch {}
}

module.exports = { parseTextItems, importPackFile, listPacks, removePack };

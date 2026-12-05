const fs = require("fs");
const { resolveConfigPath, writeConfigFile } = require("./config-paths");

const SETTINGS_NAME = "asdq-chart-settings.json";

const DEFAULTS = { fontSize: "small" };

function load() {
  try {
    const saved = JSON.parse(fs.readFileSync(resolveConfigPath(SETTINGS_NAME), "utf8"));
    return { ...DEFAULTS, ...saved };
  } catch {
    return { ...DEFAULTS };
  }
}

function save(settings) {
  writeConfigFile(resolveConfigPath(SETTINGS_NAME), JSON.stringify(settings, null, 2));
}

module.exports = { load, save };

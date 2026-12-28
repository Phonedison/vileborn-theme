import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const root = new URL("../dist/", import.meta.url);
const manifest = JSON.parse(readFileSync(new URL("module.json", root), "utf8"));

for (const path of [
  ...manifest.esmodules,
  ...manifest.styles,
  ...manifest.languages.map((l) => l.path),
])
  assert.ok(existsSync(new URL(path, root)), path);

assert.ok(!existsSync(new URL("gallery/", root)), "gallery must not ship");

console.log("Distribution verified.");

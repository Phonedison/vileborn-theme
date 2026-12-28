import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";

const read = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");
const json = (p) => JSON.parse(read(p));

test("manifest and package agree", () => {
  const m = json("public/module.json");
  assert.equal(m.id, json("package.json").name);
  assert.equal(m.version, json("package.json").version);
});

test("only Vileborn dependency", () => {
  const r = json("public/module.json").relationships;
  assert.deepEqual(
    r.systems.map((s) => s.id),
    ["vileborn"],
  );
  assert.equal(r.requires, undefined);
});

test("localization parity", () =>
  assert.deepEqual(
    Object.keys(json("public/lang/en.json").CODEX).sort(),
    Object.keys(json("public/lang/pt-BR.json").CODEX).sort(),
  ));

test("manifest resources match build names", () => {
  const m = json("public/module.json");
  assert.deepEqual(m.esmodules, ["vileborn-theme.mjs"]);
  assert.deepEqual(m.styles, ["vileborn-theme.css"]);
  assert.match(read("vite.config.ts"), /cssFileName: "vileborn-theme"/);
});

test("gallery isolated from production entry", () =>
  assert.doesNotMatch(read("src/main.ts"), /gallery/));

test("responsive styles scoped and container based", () => {
  const s = read("src/styles/_responsive.scss");
  assert.match(s, /\.cc-theme-active \.vileborn\.sheet\.actor/);
  assert.match(s, /@container cc-sheet/);
});

test("no old artwork distributed", () => {
  const files = readdirSync(new URL("../public/", import.meta.url), {
    recursive: true,
  });

  assert.ok(!files.some((f) => /\.(png|webp|svg)$/i.test(f)));
});

test("gallery labels and viewport", () => {
  const s = read("gallery/index.html");
  assert.match(s, /name="viewport"/);
  assert.match(s, /for="width"/);
});

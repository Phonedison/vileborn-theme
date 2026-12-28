import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import {
  APPROACHES,
  canDispatch,
  CONDITIONS,
  DICE,
  intentFor,
  isDie,
} from "../src/components/mechanics.ts";

const read = (path) =>
  readFileSync(new URL("../" + path, import.meta.url), "utf8");

test("mechanical display catalog has six approaches and conditions", () => {
  assert.equal(new Set(APPROACHES).size, 6);
  assert.equal(new Set(CONDITIONS).size, 6);
  assert.deepEqual(DICE, [6, 8, 10, 12]);
  assert.ok(DICE.every(isDie));
  assert.equal(isDie(20), false);
});

test("intent dispatch honors caller editability and availability", () => {
  const row = { id: "a", label: "Example", action: "test" };
  assert.deepEqual(intentFor("approaches", row, true), {
    section: "approaches",
    id: "a",
    action: "test",
  });
  assert.equal(intentFor("approaches", row, false), undefined);
  assert.equal(
    intentFor("approaches", { ...row, disabled: true }, true),
    undefined,
  );
  assert.equal(canDispatch({ id: "x", label: "Static" }, true), false);
});

test("mechanics use scoped responsive styles and shared primitives", () => {
  const css = read("src/styles/_mechanics.scss");
  assert.match(
    css,
    /:is\(\.cc-preview, \.cc-theme-active \.vileborn\.sheet\.actor \.vileborn-sheet-body\)/,
  );
  assert.match(css, /minmax\(min\(100%, 6.5rem\), 1fr\)/);
  assert.match(read("src/styles/main.scss"), /@use "mechanics"/);
  assert.match(read("src/components/mechanics.ts"), /cc-marker/);
});

test("gallery mounts mechanics and read-only specimen without production binding", () => {
  assert.match(read("gallery/main.ts"), /mountMechanics\(/);
  assert.match(read("gallery/index.html"), /id="mechanics-readonly"/);
  assert.match(read("gallery/mechanics.ts"), /!readonly.checked/);
  assert.doesNotMatch(read("src/main.ts"), /mechanics|gallery/);
});

import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import {
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { nextTabIndex } from "../src/primitives/interaction.ts";

const read = (path) =>
  readFileSync(new URL("../" + path, import.meta.url), "utf8");

test("keyboard tab navigation wraps and supports Home/End", () => {
  assert.equal(nextTabIndex("ArrowRight", 2, 3), 0);
  assert.equal(nextTabIndex("ArrowLeft", 0, 3), 2);
  assert.equal(nextTabIndex("Home", 2, 3), 0);
  assert.equal(nextTabIndex("End", 0, 3), 2);
  assert.equal(nextTabIndex("Tab", 0, 3), undefined);
  assert.equal(nextTabIndex("ArrowRight", -1, 3), undefined);
  assert.equal(nextTabIndex("ArrowRight", 0, 0), undefined);
});

test("primitives are explicitly scoped and imported", () => {
  assert.match(read("src/styles/main.scss"), /@use "primitives"/);
  const css = read("src/styles/_primitives.scss");
  assert.match(
    css,
    /:is\(\.cc-preview, \.cc-theme-active \.vileborn\.sheet\.actor \.vileborn-sheet-body\)/,
  );
  assert.match(css, /:focus-visible/);
  assert.match(css, /prefers-reduced-motion/);
  assert.match(css, /minmax\(min\(100%, 14rem\), 1fr\)/);
});

test("gallery tab IDs and accessible references agree", () => {
  const html = read("gallery/index.html");
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(ids).size, ids.length);
  for (const m of html.matchAll(
    /(?:aria-controls|aria-labelledby|aria-describedby|\bfor)="([^"]+)"/g,
  )) {
    for (const id of m[1].split(" ")) assert.ok(ids.includes(id), id);
  }
});

test("generator accepts Windows CRLF but rejects genuine token changes", () => {
  const dir = mkdtempSync(join(tmpdir(), "cc-tokens-"));
  try {
    for (const name of ["scripts", "src/foundations", "src/styles"])
      mkdirSync(join(dir, name), { recursive: true });

    for (const name of [
      "scripts/generate-tokens.mjs",
      "src/foundations/tokens.json",
    ])
      copyFileSync(new URL("../" + name, import.meta.url), join(dir, name));

    const script = join(dir, "scripts/generate-tokens.mjs");
    const target = join(dir, "src/styles/_foundations.scss");
    execFileSync(process.execPath, [script]);

    const generated = readFileSync(target, "utf8");
    writeFileSync(target, generated.replace(/\n/g, "\r\n"));
    execFileSync(process.execPath, [script, "--check"]);
    writeFileSync(target, generated + "/* changed */");

    assert.throws(() =>
      execFileSync(process.execPath, [script, "--check"], { stdio: "pipe" }),
    );
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

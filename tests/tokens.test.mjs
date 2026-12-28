import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const { common, themes, semantic } = JSON.parse(
  readFileSync(
    new URL("../src/foundations/tokens.json", import.meta.url),
    "utf8",
  ),
);

const lum = (hex) => {
  const rgb = hex
    .slice(1)
    .match(/../g)
    .map((v) => parseInt(v, 16) / 255)
    .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722;
};

const contrast = (a, b) => {
  const x = lum(a),
    y = lum(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};

test("theme token parity and valid hex", () => {
  assert.deepEqual(Object.keys(themes.dark), Object.keys(themes.light));
  for (const t of Object.values(themes))
    for (const v of Object.values(t)) assert.match(v, /^#[0-9a-f]{6}$/i);
});

test("text contrast across all surfaces", () => {
  for (const [name, t] of Object.entries(themes))
    for (const fg of [
      "ink",
      "muted",
      "accent",
      "wound",
      "darkness",
      "gold",
      "success",
      "warning",
      "info",
    ])
      for (const bg of ["bg", "panel", "raised"])
        assert.ok(
          contrast(t[fg], t[bg]) >= 4.5,
          `${name} ${fg}/${bg}: ${contrast(t[fg], t[bg])}`,
        );
});

test("action label and functional borders", () => {
  for (const t of Object.values(themes)) {
    assert.ok(contrast(t.accent, t.bg) >= 4.5);
    for (const bg of ["bg", "panel", "raised"])
      assert.ok(contrast(t["control-border"], t[bg]) >= 3);
  }
});

test("semantic references resolve", () => {
  for (const v of Object.values(semantic)) {
    const key = v.match(/^var\(--cc-(.+)\)$/)?.[1];
    assert.ok(key && (key in common || key in themes.dark));
  }
});

test("generated foundations synchronized", () =>
  execFileSync(process.execPath, [
    fileURLToPath(new URL("../scripts/generate-tokens.mjs", import.meta.url)),
    "--check",
  ]));

test("spacing scale and minimum control size", () => {
  assert.deepEqual(
    Array.from({ length: 8 }, (_, i) => common[`space-${i}`]),
    ["0px", "4px", "8px", "12px", "16px", "24px", "32px", "48px"],
  );
  assert.ok(parseInt(common["control-min"]) >= 24);
});

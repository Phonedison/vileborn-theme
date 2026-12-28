import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { locateSections } from "../src/applications/character-structure.ts";

const read = (path) =>
  readFileSync(new URL("../" + path, import.meta.url), "utf8");

const fixture = () => {
  const tags = [
    ".vileborn-header",
    "button",
    "p",
    ".vileborn-background-card",
    "h2",
    ".vileborn-approaches",
    ".vileborn-powers",
    ".vileborn-traits",
    "h2",
    ".vileborn-conditions",
    "h2",
    "ol",
    "div",
    ".vileborn-social",
    "h2",
    'label:has([name="system.distinguishingMark"])',
    "label",
    "label",
    "button",
    "h2",
    ".vileborn-backgrounds",
    "h3",
    "section",
  ];

  const children = tags.map((tag, i) => ({
    i,
    matches: (selector) => selector === tag,
    querySelector: () => (i === 3 ? {} : null),
  }));

  return {
    children,
    querySelector: (selector) =>
      selector === ".vileborn-backgrounds" ? {} : null,
  };
};

test("native sections partition every direct element exactly once", () => {
  const body = fixture();
  const groups = locateSections(body);

  assert.ok(groups);
  assert.equal(groups.header.length, 3);
  assert.equal(groups.health.length, 5);
  assert.equal(groups.identity.length, 9);

  const all = Object.values(groups).flat();

  assert.equal(all.length, body.children.length);

  assert.deepEqual(
    all.map((node) => node.i).sort((a, b) => a - b),
    body.children.map((node) => node.i),
  );
});

test("character adapter rejects unsupported structure without mutating it", () => {
  const body = fixture();

  body.children.splice(5, 1);

  assert.equal(locateSections(body), undefined);

  assert.equal(
    locateSections({
      children: [],
      querySelector: () => null,
    }),
    undefined,
  );
});

test("production integration is opt-in, native and reversible", () => {
  const bootstrap = read("src/integrations/bootstrap.ts");
  const layout = read("src/applications/character-layout.ts");

  assert.match(bootstrap, /hooks\.on\("renderApplicationV2"/);

  assert.match(bootstrap, /settings\?\.get\(MODULE_ID, "enabled"\) === true/);

  assert.match(layout, /body\.append\(\.\.\.original\)/);

  assert.match(layout, /node\.append\(\.\.\.nodes\)/);

  assert.doesNotMatch(
    layout,
    /cloneNode|innerHTML|actor\.update|dispatchEvent\(/,
  );

  assert.match(
    read("src/integrations/character.ts"),
    /\.vileborn\.sheet\.actor\.character/,
  );
});

test("character theme overrides, hidden panels and breakpoints stay scoped", () => {
  const css = read("src/styles/_character.scss");

  assert.match(css, /\.cc-theme-active \.vileborn\.sheet\.actor\.character/);

  assert.match(css, /\.cc-sheet-page\[hidden\]/);

  assert.match(
    css,
    /@container\s+cc-sheet\s*\(\s*width\s*<\s*520px\s*\)/,
    "Missing compact layout breakpoint (520px)",
  );

  assert.match(
    css,
    /@container\s+cc-sheet\s*\(\s*width\s*<\s*720px\s*\)/,
    "Missing reduced layout breakpoint (720px)",
  );

  assert.match(
    css,
    /@container\s+cc-sheet\s*\(\s*width\s*>=\s*1080px\s*\)/,
    "Missing expanded layout breakpoint (1080px)",
  );

  const foundations = read("src/styles/_foundations.scss");

  for (const theme of ["dark", "light"]) {
    assert.ok(foundations.includes(`[data-cc-theme="${theme}"]`));
  }

  assert.match(
    read("gallery/character.ts"),
    /mountCharacterLayout\(body, view/,
  );

  assert.deepEqual(
    Object.keys(JSON.parse(read("public/lang/en.json")).CODEX.Tab),
    Object.keys(JSON.parse(read("public/lang/pt-BR.json")).CODEX.Tab),
  );
});

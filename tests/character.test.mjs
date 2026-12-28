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

test("approach glyph mapping accepts only known native action contracts", async () => {
  const { approachActionIcon } =
    await import("../src/applications/approach-controls.ts");

  for (const kind of ["test", "reaction", "dark", "heritage"])
    assert.equal(approachActionIcon({ action: "rollApproach", kind }), kind);

  assert.equal(
    approachActionIcon({ action: "characterCommand", command: "setApproach" }),
    "apply",
  );

  assert.equal(
    approachActionIcon({ action: "rollApproach", kind: "impulse" }),
    undefined,
  );

  assert.equal(
    approachActionIcon({ action: "characterCommand", command: "healWound" }),
    undefined,
  );

  assert.equal(approachActionIcon({ kind: "test" }), undefined);
});

test("compact approach decoration preserves attributes and restores them", async () => {
  const { refineApproachControls } =
    await import("../src/applications/approach-controls.ts");
  const attrs = new Map([
    ["title", "Existing title"],
    ["data-action", "rollApproach"],
    ["data-kind", "test"],
  ]);
  const button = {
    disabled: true,
    textContent: "Teste",
    dataset: {
      action: "rollApproach",
      kind: "test",
      set ccActionIcon(value) {
        attrs.set("data-cc-action-icon", value);
      },
    },
    getAttribute: (key) => attrs.get(key) ?? null,
    hasAttribute: (key) => attrs.has(key),
    setAttribute: (key, value) => attrs.set(key, value),
    removeAttribute: (key) => attrs.delete(key),
  };
  const root = new EventTarget();
  root.querySelectorAll = () => [button];
  const original = new Map(attrs);
  const restore = refineApproachControls(root, { textContent: "Hint" });
  assert.equal(attrs.get("data-cc-action-icon"), "test");
  assert.equal(attrs.get("aria-label"), "Teste");
  assert.equal(attrs.get("title"), "Existing title");
  assert.equal(button.disabled, true);
  assert.equal(button.textContent, "Teste");
  restore();
  assert.deepEqual(attrs, original);
});

test("refinement keeps navigation above approaches and scoped compact styles", () => {
  const layout = read("src/applications/character-layout.ts");
  assert.match(
    layout,
    /shell\.append\(\s*panel\(sections\.header,\s*"cc-sheet-hero"\),\s*nav,\s*status,\s*approaches,/,
  );
  assert.match(layout, /restoreApproaches\(\)/);
  const css = read("src/styles/_character.scss");
  assert.match(css, /\.vileborn-approach button\[data-cc-action-icon\]/);
  assert.match(
    css,
    /\.vileborn-approach \.vileborn-roll-actions\s*\{\s*display:\s*contents/,
  );
});

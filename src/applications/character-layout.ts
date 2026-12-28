import { bindTabs } from "../primitives/interaction";
import { refineApproachControls } from "./approach-controls";
import { locateSections } from "./character-structure";

export const CHARACTER_TABS = [
  "overview",
  "powers",
  "social",
  "progression",
] as const;
type Tab = (typeof CHARACTER_TABS)[number];
export type CharacterView = { tab: Tab; theme?: "light" | "dark" };
export type Localize = (key: string) => string;

const mounted = new WeakMap<HTMLElement, () => void>();
let serial = 0;

export const mountCharacterLayout = (
  body: HTMLElement,
  view: CharacterView,
  localize: Localize,
): boolean => {
  if (mounted.has(body)) return true;

  const sections = locateSections(body);
  if (!sections) return false;

  const original = Array.from(body.childNodes);
  const doc = body.ownerDocument;
  const id = `cc-character-${++serial}`;

  const create = (tag: string, className: string) => {
    const node = doc.createElement(tag);
    node.className = className;
    return node;
  };

  const panel = (nodes: Element[], extra = "") => {
    const node = create("section", `cc-sheet-panel ${extra}`);
    node.append(...nodes);
    return node;
  };

  const shell = create("div", "cc-character-shell");
  const nav = create("div", "cc-sheet-navigation");
  const tabs = create("div", "cc-tablist");
  tabs.setAttribute("role", "tablist");
  tabs.setAttribute("aria-label", localize("CODEX.SheetNavigation"));

  const toggle = doc.createElement("button");
  toggle.type = "button";
  toggle.className = "cc-button cc-sheet-theme";

  const setTheme = (theme: "light" | "dark") => {
    view.theme = theme;
    body.dataset.ccTheme = theme;
    toggle.textContent = localize(
      theme === "light" ? "CODEX.Noctis" : "CODEX.Scriptorium",
    );

    toggle.setAttribute(
      "aria-label",
      localize("CODEX.SwitchTheme") + ": " + toggle.textContent,
    );
  };

  setTheme(
    view.theme ??
      (body.closest(".theme-light") ||
      doc.documentElement.classList.contains("theme-light")
        ? "light"
        : "dark"),
  );
  toggle.addEventListener("click", () =>
    setTheme(view.theme === "light" ? "dark" : "light"),
  );

  nav.append(tabs, toggle);

  const pages = new Map<Tab, HTMLElement>();

  for (const key of CHARACTER_TABS) {
    const button = doc.createElement("button");
    button.type = "button";
    button.className = "cc-tab";
    button.id = `${id}-${key}-tab`;
    button.textContent = localize(`CODEX.Tab.${key}`);
    button.setAttribute("role", "tab");
    button.setAttribute("aria-controls", `${id}-${key}`);
    button.setAttribute("aria-selected", String(view.tab === key));
    button.tabIndex = view.tab === key ? 0 : -1;
    tabs.append(button);

    const page = create("section", "cc-sheet-page");
    page.id = `${id}-${key}`;
    page.setAttribute("role", "tabpanel");
    page.setAttribute("aria-labelledby", button.id);
    page.hidden = view.tab !== key;
    pages.set(key, page);
  }

  const overview = pages.get("overview")!;
  overview.classList.add("cc-sheet-overview");

  const identity = create("div", "cc-sheet-identity");
  identity.append(panel(sections.traits), panel(sections.identity));
  overview.append(panel(sections.health, "cc-sheet-health"), identity);
  pages.get("powers")!.append(panel(sections.powers, "cc-sheet-powers"));
  pages.get("social")!.append(panel(sections.social));
  pages.get("progression")!.append(panel(sections.progression));

  const status = create("div", "cc-sheet-status");

  const heritageText = sections.powers[0]
    ?.querySelector(".vileborn-background-card > p")
    ?.textContent?.trim();

  const woundHeading = sections.health.find(
    (node) => node.matches("h2") && node !== sections.health[0],
  );

  const conditionCount =
    sections.health[1]?.querySelectorAll(".vileborn-condition.marked").length ??
    0;

  const conditionTotal =
    sections.health[1]?.querySelectorAll(".vileborn-condition").length ?? 0;

  for (const text of [
    heritageText,
    woundHeading?.textContent?.trim(),
    conditionTotal
      ? `${sections.health[0]?.textContent?.trim()}: ${conditionCount}/${conditionTotal}`
      : undefined,
  ]) {
    if (!text) continue;
    const item = create("span", "cc-sheet-status-item");
    item.textContent = text;
    status.append(item);
  }

  const approaches = panel(sections.approaches, "cc-sheet-approaches");
  const actionHint = create("p", "cc-approach-hint");
  actionHint.textContent = localize("CODEX.ApproachActionHint");
  approaches.append(actionHint);

  const restoreApproaches = refineApproachControls(approaches, actionHint);

  shell.append(
    panel(sections.header, "cc-sheet-hero"),
    nav,
    status,
    approaches,
    ...pages.values(),
  );

  body.append(shell);
  body.classList.add("cc-character-layout");
  const unbind = bindTabs(shell);
  const remember = () => {
    const selected = tabs.querySelector('[aria-selected="true"]');
    const key = CHARACTER_TABS.find((k) => selected?.id === `${id}-${k}-tab`);
    if (key) view.tab = key;
  };
  tabs.addEventListener("click", remember);
  tabs.addEventListener("keydown", remember);
  mounted.set(body, () => {
    unbind();
    restoreApproaches();
    tabs.removeEventListener("click", remember);
    tabs.removeEventListener("keydown", remember);

    if (shell.parentNode === body) {
      body.append(...original);
      shell.remove();
    }
    body.classList.remove("cc-character-layout");
    delete body.dataset.ccTheme;
    mounted.delete(body);
  });
  return true;
};

export const unmountCharacterLayout = (body: HTMLElement): void => {
  mounted.get(body)?.();
};

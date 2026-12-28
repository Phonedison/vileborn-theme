export const nextTabIndex = (
  key: string,
  index: number,
  count: number,
): number | undefined => {
  if (count < 1 || index < 0 || index >= count) return undefined;

  switch (key) {
    case "ArrowRight":
      return (index + 1) % count;

    case "ArrowLeft":
      return (index + count - 1) % count;

    case "Home":
      return 0;

    case "End":
      return count - 1;

    default:
      return undefined;
  }
};

export const bindMarkers = (root: HTMLElement): (() => void) => {
  const onClick = (event: MouseEvent) => {
    const button =
      event.target instanceof Element
        ? event.target.closest<HTMLButtonElement>(
            "button.cc-marker[aria-pressed]",
          )
        : null;
    if (!button || !root.contains(button) || button.disabled) return;
    button.setAttribute(
      "aria-pressed",
      String(button.getAttribute("aria-pressed") !== "true"),
    );
  };
  root.addEventListener("click", onClick);
  return () => root.removeEventListener("click", onClick);
};

export const bindTabs = (root: HTMLElement): (() => void) => {
  const list = root.querySelector<HTMLElement>("[role=tablist]");
  if (!list) return () => {};

  const tabs = Array.from(
    list.querySelectorAll<HTMLButtonElement>("button[role=tab]"),
  );

  const panels = Array.from(
    root.querySelectorAll<HTMLElement>("[role=tabpanel]"),
  );

  const enabled = () => tabs.filter((tab) => !tab.disabled);

  const activate = (tab: HTMLButtonElement, focus = false) => {
    if (tab.disabled) return;

    const target = tab.getAttribute("aria-controls");
    if (!panels.some((panel) => panel.id === target)) return;

    tabs.forEach((item) => {
      item.setAttribute("aria-selected", String(item === tab));
      item.tabIndex = item === tab ? 0 : -1;
    });

    panels.forEach((panel) => {
      panel.hidden = panel.id !== target;
    });

    if (focus) tab.focus();
  };
  const click = (event: MouseEvent) => {
    const tab =
      event.target instanceof Element
        ? event.target.closest<HTMLButtonElement>("button[role=tab]")
        : null;

    if (tab && tabs.includes(tab)) activate(tab);
  };
  const keydown = (event: KeyboardEvent) => {
    const available = enabled();
    const index = available.findIndex((tab) => tab === event.target);

    const next = nextTabIndex(event.key, index, available.length);
    if (next === undefined) return;

    const tab = available[next];
    if (!tab) return;

    event.preventDefault();

    activate(tab, true);
  };
  const initial =
    enabled().find((tab) => tab.getAttribute("aria-selected") === "true") ??
    enabled()[0];
  if (initial) activate(initial);

  list.addEventListener("click", click);
  list.addEventListener("keydown", keydown);

  return () => {
    list.removeEventListener("click", click);
    list.removeEventListener("keydown", keydown);
  };
};

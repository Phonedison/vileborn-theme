export const approachActionIcon = (data: DOMStringMap): string | undefined => {
  if (data.action === "characterCommand" && data.command === "setApproach")
    return "apply";

  if (data.action !== "rollApproach") return undefined;

  switch (data.kind) {
    case "test":
    case "reaction":
    case "dark":
    case "heritage":
      return data.kind;

    default:
      return undefined;
  }
};

export const refineApproachControls = (
  root: HTMLElement,
  hint: HTMLElement,
): (() => void) => {
  const fallback = hint.textContent ?? "";
  const restored: (() => void)[] = [];
  const labels = new Map<HTMLButtonElement, string>();

  for (const button of Array.from(
    root.querySelectorAll<HTMLButtonElement>(
      ".vileborn-approach > button, .vileborn-approach > .vileborn-roll-actions > button",
    ),
  )) {
    const icon = approachActionIcon(button.dataset);
    const label =
      button.getAttribute("aria-label") || button.textContent?.trim();

    if (!icon || !label) continue;

    const before = new Map(
      ["title", "aria-label", "data-cc-action-icon"].map(
        (name) => [name, button.getAttribute(name)] as const,
      ),
    );

    button.dataset.ccActionIcon = icon;

    if (!button.hasAttribute("title")) button.title = label;

    if (
      !button.hasAttribute("aria-label") &&
      !button.hasAttribute("aria-labelledby")
    )
      button.setAttribute("aria-label", label);

    labels.set(button, label);
    restored.push(() => {
      for (const [name, value] of before) {
        if (value === null) button.removeAttribute(name);
        else button.setAttribute(name, value);
      }
    });
  }

  const describe = (event: Event) => {
    const target =
      event.target instanceof Element
        ? event.target.closest<HTMLButtonElement>("button[data-cc-action-icon]")
        : null;
    if (target && labels.has(target)) hint.textContent = labels.get(target)!;
  };

  const reset = (event: FocusEvent | PointerEvent) => {
    const focused = root.ownerDocument.activeElement;
    if (
      focused instanceof HTMLButtonElement &&
      labels.has(focused) &&
      event.type !== "focusout"
    ) {
      hint.textContent = labels.get(focused)!;
      return;
    }
    hint.textContent = fallback;
  };

  root.addEventListener("pointerover", describe);
  root.addEventListener("focusin", describe);
  root.addEventListener("pointerleave", reset);
  root.addEventListener("focusout", reset);

  return () => {
    root.removeEventListener("pointerover", describe);
    root.removeEventListener("focusin", describe);
    root.removeEventListener("pointerleave", reset);
    root.removeEventListener("focusout", reset);
    restored.forEach((restore) => restore());
  };
};

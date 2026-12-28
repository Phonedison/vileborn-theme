import {
  mountCharacterLayout,
  unmountCharacterLayout,
  type CharacterView,
  type Localize,
} from "../applications/character-layout";

export const createCharacterIntegration = (localize: Localize) => {
  const views = new WeakMap<object, CharacterView>();
  const selector = ".vileborn.sheet.actor.character .vileborn-sheet-body";

  const render = (application: object, element: HTMLElement) => {
    const body = element.matches(".vileborn-sheet-body")
      ? element
      : element.querySelector<HTMLElement>(".vileborn-sheet-body");
    if (
      !body ||
      !(
        element.matches(".vileborn.sheet.actor.character") ||
        body.closest(".vileborn.sheet.actor.character")
      )
    )
      return;
    const view = views.get(application) ?? { tab: "overview" };
    views.set(application, view);
    mountCharacterLayout(body, view, localize);
  };

  const refresh = (enabled: boolean) => {
    for (const body of Array.from(
      document.querySelectorAll<HTMLElement>(selector),
    )) {
      if (!enabled) unmountCharacterLayout(body);
    }
  };
  return { render, refresh };
};

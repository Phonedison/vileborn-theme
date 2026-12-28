import { MODULE_ID, ROOT_CLASS, SYSTEM_ID } from "../config/module";
import type { HookHost, ThemeHost } from "./host";

export const installTheme = (
  hooks: HookHost,
  getGame: () => ThemeHost | undefined,
  root: Pick<HTMLElement, "classList">,
): void => {
  const apply = (enabled: boolean) =>
    root.classList.toggle(ROOT_CLASS, enabled);

  hooks.once("init", () => {
    const game = getGame();
    if (game?.system?.id !== SYSTEM_ID || !game.settings) return;

    game.settings.register(MODULE_ID, "enabled", {
      name: "CODEX.Enabled",
      hint: "CODEX.Hint",
      scope: "client",
      config: true,
      type: Boolean,
      default: false,
      onChange: apply,
    });
  });

  hooks.once("ready", () => {
    const game = getGame();
    apply(
      game?.system?.id === SYSTEM_ID &&
        game.settings?.get(MODULE_ID, "enabled") === true,
    );
  });
};

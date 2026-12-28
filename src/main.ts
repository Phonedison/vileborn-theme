import { installTheme } from "./integrations/bootstrap";
import type { HookHost, ThemeHost } from "./integrations/host";
import "./styles/main.scss";

const host = globalThis as typeof globalThis & {
  Hooks?: HookHost;
  game?: ThemeHost;
};

if (host.Hooks && typeof document !== "undefined") {
  installTheme(host.Hooks, () => host.game, document.documentElement);
}

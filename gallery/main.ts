import { bindMarkers, bindTabs } from "../src/primitives/interaction";
import "../src/styles/main.scss";
import "./gallery.scss";
import { mountMechanics } from "./mechanics";

const $ = <T extends HTMLElement>(id: string) =>
  document.getElementById(id) as T;

const preview = $<HTMLElement>("preview");

const width = $<HTMLInputElement>("width");

const resize = () => {
  preview.style.inlineSize = `${width.value}px`;
  $<HTMLOutputElement>("size").value =
    `${width.value} px (limited to available space)`;
};

width.addEventListener("input", resize);

resize();

$<HTMLButtonElement>("theme").addEventListener("click", () => {
  const light = preview.dataset.theme !== "light";
  preview.dataset.theme = light ? "light" : "dark";

  const button = $<HTMLButtonElement>("theme");
  button.textContent = light ? "Dark theme" : "Light theme";
  button.setAttribute("aria-pressed", String(light));
});

const names = [
  "Força",
  "Vontade",
  "Influência",
  "Razão",
  "Precisão",
  "Subterfúgio",
];

names.forEach((name, i) => {
  const div = document.createElement("div");
  div.className = "approach";

  const b = document.createElement("strong");
  b.textContent = `D${[8, 10, 6, 8, 6, 6][i]}`;
  div.append(b, document.createTextNode(name));

  $("approaches").append(div);
});

const markers = (id: string, labels: string[]) => {
  labels.forEach((label) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () =>
      button.setAttribute(
        "aria-pressed",
        String(button.getAttribute("aria-pressed") !== "true"),
      ),
    );
    $(id).append(button);
  });
};

markers("marks", ["9+", "6+", "3+"]);

markers("wounds", ["Ferida 1", "Ferida 2", "Ferida 3", "Fora de jogo"]);

["Ansiedade", "Exaustão", "Vergonha", "Medo", "Confusão", "Raiva"].forEach(
  (name) => {
    const label = document.createElement("label");
    const input = document.createElement("input");

    input.type = "checkbox";
    label.append(input, document.createTextNode(name));
    $("conditions").append(label);
  },
);

const swatches = [
  "bg",
  "panel",
  "raised",
  "ink",
  "muted",
  "accent",
  "wound",
  "darkness",
  "gold",
  "line",
  "control-border",
  "success",
  "warning",
  "info",
];

for (const token of swatches) {
  const item = document.createElement("div");
  item.className = "swatch";

  const sample = document.createElement("span");
  sample.className = "swatch-color";
  sample.style.background = `var(--cc-${token})`;

  const name = document.createElement("code");
  name.textContent = `--cc-${token}`;

  const value = document.createElement("small");
  value.dataset.token = token;
  item.append(sample, name, value);

  $("swatches").append(item);
}

const updateSwatches = () => {
  const style = getComputedStyle(preview);
  preview.querySelectorAll<HTMLElement>("[data-token]").forEach((el) => {
    el.textContent = style.getPropertyValue(`--cc-${el.dataset.token}`).trim();
  });
};

$("theme").addEventListener("click", updateSwatches);
updateSwatches();

for (let i = 1; i <= 7; i++) {
  const row = document.createElement("div");
  row.className = "space-sample";

  const bar = document.createElement("span");
  bar.style.inlineSize = `var(--cc-space-${i})`;

  row.append(
    bar,
    document.createTextNode(
      `space-${i} · ${getComputedStyle(preview).getPropertyValue(`--cc-space-${i}`).trim()}`,
    ),
  );

  $("spacing").append(row);
}

bindMarkers($("primitive-markers"));
bindTabs($("primitive-tabs"));

preview
  .querySelectorAll<HTMLButtonElement>("[data-demo-action]")
  .forEach((button) => {
    button.addEventListener("click", () => {
      $("primitive-feedback").textContent =
        `${button.dataset.demoAction} action activated.`;
    });
  });

const required = $<HTMLInputElement>("primitive-invalid");

required.addEventListener("input", () => {
  const invalid = required.value.trim().length === 0;
  required.setAttribute("aria-invalid", String(invalid));

  $("primitive-error").textContent = invalid
    ? "Enter a value."
    : "Value entered.";
});

mountMechanics(
  $("mechanics-library"),
  $("mechanics-feedback"),
  $<HTMLInputElement>("mechanics-readonly"),
);

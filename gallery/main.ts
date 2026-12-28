import "../src/styles/main.scss";
import "./gallery.scss";

const $ = <T extends HTMLElement>(id: string) =>
  document.getElementById(id) as T;

const preview = $<HTMLElement>("preview");

const width = $<HTMLInputElement>("width");

const resize = () => {
  preview.style.inlineSize = `${width.value}px`;
  $<HTMLOutputElement>("size").value =
    `${width.value} px (limitado ao espaço disponível)`;
};

width.addEventListener("input", resize);

resize();

$<HTMLButtonElement>("theme").addEventListener("click", () => {
  const light = preview.dataset.theme !== "light";
  preview.dataset.theme = light ? "light" : "dark";

  const button = $<HTMLButtonElement>("theme");
  button.textContent = light ? "Tema escuro" : "Tema claro";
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

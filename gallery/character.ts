import {
  mountCharacterLayout,
  unmountCharacterLayout,
  type CharacterView,
} from "../src/applications/character-layout";
import "../src/styles/main.scss";
import "./character.scss";
import "./gallery.scss";

const form = document.querySelector<HTMLFormElement>("#character-specimen")!;
const body = form.querySelector<HTMLElement>(".vileborn-sheet-body")!;
const labels: Record<string, string> = {
  "CODEX.Tab.overview": "Overview",
  "CODEX.Tab.powers": "Powers",
  "CODEX.Tab.social": "Bonds",
  "CODEX.Tab.progression": "Progression",
  "CODEX.SheetNavigation": "Character sections",
  "CODEX.SwitchTheme": "Switch theme",
  "CODEX.ApproachActionHint": "Hover or focus an action to see its name.",
  "CODEX.Noctis": "Noctis",
  "CODEX.Scriptorium": "Scriptorium",
};
const view: CharacterView = { tab: "overview" };
const names = [
  "Strength",
  "Willpower",
  "Influence",
  "Reason",
  "Precision",
  "Subterfuge",
];

for (const [i, name] of names.entries()) {
  const group = document.createElement("div");
  group.className = "vileborn-approach";
  group.dataset.commandGroup = "";

  const label = document.createElement("label");
  label.textContent = name;

  const select = document.createElement("select");
  select.dataset.die = "";

  for (const die of [6, 8, 10]) {
    const option = new Option(`d${die}`, String(die));
    option.selected = die === (i === 1 ? 10 : 8);
    select.add(option);
  }

  label.append(select);
  group.append(label);
  const modifier = document.createElement("small");
  modifier.textContent = "Test modifier: 0";
  group.append(modifier);

  const actions = document.createElement("div");
  actions.className = "vileborn-roll-actions";

  for (const kind of ["test", "reaction", "dark", "heritage"]) {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.action = "rollApproach";
    button.dataset.kind = kind;
    button.textContent = kind;
    actions.append(button);
  }

  group.append(actions);
  const apply = document.createElement("button");
  apply.type = "button";
  apply.dataset.action = "characterCommand";
  apply.dataset.command = "setApproach";
  apply.textContent = "Apply";
  group.append(apply);
  document.querySelector("#specimen-approaches")!.append(group);
}

for (const [i, name] of [
  "Anxiety",
  "Exhaustion",
  "Shame",
  "Fear",
  "Confusion",
  "Anger",
].entries()) {
  const card = document.createElement("div");
  card.className = `vileborn-condition${i === 0 ? " marked" : ""}`;

  const title = document.createElement("strong");
  title.textContent = name;

  const button = document.createElement("button");
  button.type = "button";
  button.dataset.action = "characterCommand";
  button.dataset.command = "setCondition";
  button.textContent = "Preview";
  card.append(title, button);
  document.querySelector("#specimen-conditions")!.append(card);
}

const mount = () =>
  mountCharacterLayout(body, view, (key) => labels[key] ?? key);
mount();

const width = document.querySelector<HTMLInputElement>("#sheet-width")!;

const resize = () => {
  form.style.inlineSize = `${width.value}px`;
  document.querySelector("#sheet-size")!.textContent = `${width.value} px`;
};

width.addEventListener("input", resize);
resize();

const toggle = document.querySelector<HTMLButtonElement>("#sheet-switch")!;
toggle.addEventListener("click", () => {
  if (body.classList.contains("cc-character-layout")) {
    unmountCharacterLayout(body);
    toggle.textContent = "Apply theme layout";
  } else {
    mount();
    toggle.textContent = "Restore native layout";
  }
});

const feedback = document.querySelector("#sheet-feedback")!;
form.addEventListener("click", (event) => {
  const button =
    event.target instanceof Element
      ? event.target.closest<HTMLButtonElement>("button[data-action]")
      : null;

  if (button && !button.disabled)
    feedback.textContent = `Demo action: ${button.dataset.action} / ${button.dataset.command ?? button.dataset.operation ?? button.dataset.kind ?? ""}`;
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  feedback.textContent = "Demo identity submission; no document written.";
});

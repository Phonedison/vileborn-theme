export const APPROACHES = [
  "strength",
  "will",
  "influence",
  "reason",
  "precision",
  "subterfuge",
] as const;

export const CONDITIONS = [
  "anxiety",
  "exhaustion",
  "shame",
  "fear",
  "confusion",
  "anger",
] as const;

export const DICE = [6, 8, 10, 12] as const;

export type Die = (typeof DICE)[number];

export type Row = {
  id: string;
  label: string;
  detail?: string;
  value?: string;
  marked?: boolean;
  disabled?: boolean;
  action?: string;
};

export type Section = {
  id: string;
  title: string;
  rows: readonly Row[];
  tone?: "danger" | "darkness";
  layout?: "markers" | "approaches" | "list";
  note?: string;
};

export type Intent = { section: string; id: string; action: string };

export const isDie = (n: number): n is Die => DICE.some((d) => d === n);

export const canDispatch = (row: Row, editable: boolean): boolean =>
  editable && !row.disabled && Boolean(row.action);

export const intentFor = (
  section: string,
  row: Row,
  editable: boolean,
): Intent | undefined =>
  canDispatch(row, editable) && row.action
    ? { section, id: row.id, action: row.action }
    : undefined;

const element = <K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className: string,
  text?: string,
): HTMLElementTagNameMap[K] => {
  const node = document.createElement(tag);
  node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
};

export const renderMechanicalSection = (
  section: Section,
  editable: boolean,
  dispatch: (intent: Intent) => void,
): HTMLElement => {
  const panel = element("section", "cc-panel cc-mechanical cc-stack");
  panel.dataset.section = section.id;

  if (section.tone) panel.dataset.tone = section.tone;

  panel.append(element("h4", "cc-panel-title", section.title));

  if (section.note)
    panel.append(element("p", "cc-mechanical-detail", section.note));

  const group = element("div", "cc-mechanical-group");

  group.dataset.layout = section.layout ?? "list";

  for (const row of section.rows) {
    const item = element("div", "cc-mechanical-row");
    item.dataset.id = row.id;

    const control = row.action
      ? element("button", row.marked !== undefined ? "cc-marker" : "cc-button")
      : element("div", "cc-mechanical-static");

    if (control instanceof HTMLButtonElement) {
      control.type = "button";
      control.disabled = !canDispatch(row, editable);

      if (row.marked !== undefined)
        control.setAttribute("aria-pressed", String(row.marked));

      if (section.tone) control.dataset.tone = section.tone;

      control.addEventListener("click", () => {
        const intent = intentFor(section.id, row, editable);
        if (intent) dispatch(intent);
      });
    }

    control.append(element("span", "cc-mechanical-label", row.label));

    if (row.value !== undefined)
      control.append(element("strong", "cc-mechanical-value", row.value));

    if (row.marked !== undefined && !row.action)
      control.append(
        element("span", "cc-mechanical-value", row.marked ? "◆" : "◇"),
      );

    item.append(control);

    if (row.detail)
      item.append(element("small", "cc-mechanical-detail", row.detail));
    group.append(item);
  }

  panel.append(group);
  return panel;
};

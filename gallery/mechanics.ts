import type { Intent, Row, Section } from "../src/components/mechanics";
import {
  APPROACHES,
  renderMechanicalSection,
} from "../src/components/mechanics";

const mark = (id: string, label: string, detail?: string): Row => ({
  id,
  label,
  detail,
  marked: false,
  action: "toggle-demo",
});
const sections: Section[] = [
  {
    id: "approaches",
    title: "Approaches / dice",
    layout: "approaches",
    rows: [
      "Strength",
      "Will",
      "Influence",
      "Reason",
      "Precision",
      "Subterfuge",
    ].map((label, i) => ({
      id: APPROACHES[i]!,
      label,
      value: `d${[8, 10, 6, 8, 6, 6][i]}`,
      detail: "Modifier: 0",
      action: "test-demo",
    })),
  },
  {
    id: "personality",
    title: "Personality",
    rows: [
      { id: "determined", label: "Determined" },
      { id: "reserved", label: "Reserved" },
    ],
  },
  {
    id: "training",
    title: "Training",
    rows: [
      { id: "investigation", label: "Investigation" },
      { id: "combat", label: "Combat" },
    ],
  },
  {
    id: "conditions",
    title: "Conditions",
    tone: "danger",
    rows: [
      mark("anxiety", "Anxiety", "−1 Reason, Precision, Subterfuge"),
      mark("exhaustion", "Exhaustion", "−1 Strength, Will, Influence"),
      mark("shame", "Shame", "Personality blocked"),
      mark("fear", "Fear", "Training blocked"),
      mark("confusion", "Confusion", "Motivations blocked"),
      mark("anger", "Anger", "Bonds blocked"),
    ],
  },
  {
    id: "wounds",
    title: "Wounds",
    tone: "danger",
    layout: "markers",
    rows: [mark("1", "1"), mark("2", "2"), mark("3", "3")],
  },
  {
    id: "out-of-play",
    title: "Out of play",
    tone: "danger",
    rows: [mark("out", "Out of play", "Cannot act or face tests")],
  },
  {
    id: "heritage",
    title: "Dark heritage marks",
    tone: "darkness",
    layout: "markers",
    rows: [mark("1", "9+"), mark("2", "6+"), mark("3", "3+")],
  },
  {
    id: "gifts",
    title: "Gifts",
    tone: "darkness",
    rows: [
      mark("gift-a", "Example gift", "Illustrative power; no effect applied"),
      { ...mark("gift-b", "Unavailable gift"), disabled: true },
    ],
  },
  {
    id: "impulse",
    title: "Impulse",
    tone: "darkness",
    note: "Narrative example only",
    rows: [
      { id: "resist", label: "Resist", action: "resist-demo" },
      { id: "yield", label: "Yield", action: "yield-demo" },
    ],
  },
  {
    id: "motivations",
    title: "Motivations",
    rows: [
      mark("aspiration", "Aspiration", "Find my place in the world"),
      mark("duty", "Duty", "Protect my companions"),
    ],
  },
  {
    id: "bonds",
    title: "Bonds",
    rows: [
      { ...mark("elara", "Elara"), value: "4" },
      { ...mark("adrian", "Adrian"), value: "6" },
    ],
  },
  {
    id: "resources",
    title: "Resources",
    rows: [
      { id: "lantern", label: "Lantern", detail: "Permanent" },
      {
        id: "provisions",
        label: "Provisions",
        detail: "Consumable",
        action: "consume-demo",
      },
    ],
  },
  ...[1, 2, 3].map(
    (act): Section => ({
      id: `act-${act}`,
      title: `Act ${act}`,
      rows: ["Approach", "Personality", "Training", "Gift"].map((label) =>
        mark(label.toLowerCase(), label),
      ),
    }),
  ),
  {
    id: "abilities",
    title: "Abilities",
    rows: [
      mark("ability-a", "Example ability", "Session use — demonstration only"),
    ],
  },
  {
    id: "dark-die",
    title: "Darkness die",
    tone: "darkness",
    rows: [{ id: "d12", label: "Darkness", value: "d12" }],
  },
];

export const mountMechanics = (
  root: HTMLElement,
  feedback: HTMLElement,
  readonly: HTMLInputElement,
): void => {
  const dispatch = (intent: Intent) => {
    const section = sections.find((s) => s.id === intent.section);
    const row = section?.rows.find((r) => r.id === intent.id);

    if (!row || readonly.checked || row.disabled) return;

    feedback.textContent = `${section?.title}: ${row.label} — ${intent.action} (demo only).`;

    if (intent.action === "toggle-demo") {
      row.marked = !row.marked;

      const button = root.querySelector<HTMLButtonElement>(
        `[data-section="${section?.id}"] [data-id="${row.id}"] button`,
      );

      button?.setAttribute("aria-pressed", String(row.marked));
    }
  };

  const render = () =>
    root.replaceChildren(
      ...sections.map((section) =>
        renderMechanicalSection(section, !readonly.checked, dispatch),
      ),
    );

  readonly.addEventListener("change", render);
  render();
};

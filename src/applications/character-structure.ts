export const locateSections = (body: HTMLElement) => {
  const nodes = Array.from(body.children);

  const at = (selector: string) =>
    nodes.findIndex((node) => node.matches(selector));

  const header = at(".vileborn-header");
  const progression = at(".vileborn-background-card");
  const approaches = at(".vileborn-approaches");
  const powers = at(".vileborn-powers");
  const traits = at(".vileborn-traits");
  const conditions = at(".vileborn-conditions");
  const social = at(".vileborn-social");
  const identityField = at('label:has([name="system.distinguishingMark"])');
  const identity = identityField - 1;
  if (
    !(
      header === 0 &&
      progression > header &&
      approaches > progression + 1 &&
      powers === approaches + 1 &&
      traits === powers + 1 &&
      conditions === traits + 2 &&
      social > conditions &&
      identity === social + 1 &&
      nodes[approaches - 1]?.matches("h2") &&
      nodes[traits + 1]?.matches("h2") &&
      nodes[identity]?.matches("h2") &&
      nodes[progression]?.querySelector("[data-progression-group], h3") &&
      body.querySelector(".vileborn-backgrounds")
    )
  )
    return undefined;

  return {
    header: nodes.slice(0, progression),
    progression: nodes.slice(progression, approaches - 1),
    approaches: nodes.slice(approaches - 1, powers),
    powers: nodes.slice(powers, traits),
    traits: nodes.slice(traits, traits + 1),
    health: nodes.slice(traits + 1, social),
    social: nodes.slice(social, identity),
    identity: nodes.slice(identity),
  };
};

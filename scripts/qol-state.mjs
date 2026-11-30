export function woundReminderLines(actor, actors, localize) {
  const lines = [];
  const dramaticWounds = actor.system.dwounds.value;

  if (actor.type === "hero" || actor.type === "playercharacter") {
    if (dramaticWounds >= 1) lines.push(localize("QOL.Wounds.HeroFirst"));
    if (dramaticWounds >= 3) lines.push(localize("QOL.Wounds.HeroThird"));
  }

  if (actor.type === "villain" || actor.type === "monster") {
    const count = Array.from(actors).filter(
      (candidate) =>
        (candidate.type === "hero" || candidate.type === "playercharacter") &&
        candidate.system.dwounds.value >= 2,
    ).length;
    if (count > 0) lines.push(localize("QOL.Wounds.VillainBonus", { bonus: count * 2, count }));
  }

  return lines;
}

export function nonNegativeInteger(value) {
  const number = Number(value);
  return Number.isFinite(number) ? Math.max(0, Math.trunc(number)) : 0;
}

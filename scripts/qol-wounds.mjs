import { woundReminderLines } from "./qol-state.mjs";

Hooks.on("renderDialogV2", (_dialog, html) => {
  if (!game.settings.get("7thsea-qol", "enableWoundsWarning")) return;

  const marker = html.querySelector('[data-roll-kind="approach"][data-actor-uuid]');
  if (!marker) return;

  const actorUuid = marker.dataset.actorUuid;
  const actor = actorUuid ? fromUuidSync(actorUuid) : null;
  if (!actor) {
    console.error(`7th Sea QOL | Could not resolve approach actor ${actorUuid}.`);
    ui.notifications.error(game.i18n.localize("QOL.Error.ApproachActorMissing"));
    return;
  }

  const bonusField = html.querySelector("input[name='bonusDice']");
  const group = bonusField?.closest(".form-group");
  if (!group) {
    console.error("7th Sea QOL | The approach dialog is missing its bonus-dice field.");
    ui.notifications.error(game.i18n.localize("QOL.Error.ApproachFieldMissing"));
    return;
  }

  const reminders = woundReminderLines(actor, game.actors, (key, data) =>
    game.i18n.localize(key, data),
  );
  if (!reminders.length || html.querySelector(".qol-wound-reminder")) return;

  const note = document.createElement("div");
  note.className = "qol-wound-reminder";
  note.setAttribute("role", "note");
  note.style.cssText = "font-size:12px;margin-top:6px;color:#b00;font-weight:bold";
  for (const reminder of reminders) {
    const line = document.createElement("p");
    line.textContent = reminder;
    note.append(line);
  }
  group.insertAdjacentElement("afterend", note);
});

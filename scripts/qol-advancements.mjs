import { nonNegativeInteger } from "./qol-state.mjs";

function saveFailed(error) {
  console.error("7th Sea QOL | Saving Advancements failed.", error);
  ui.notifications.error(game.i18n.localize("QOL.Error.AdvancementsSave"));
}

Hooks.on("renderActorSheetV2", (sheet, html) => {
  const actor = sheet.document;
  if (!sheet.isEditable || actor.type !== "playercharacter") return;

  const status = html.querySelector(".character-status");
  if (!status || status.querySelector(".qol-advancements")) return;

  const block = document.createElement("div");
  block.className = "status-panel qol-advancements";

  const input = document.createElement("input");
  input.type = "number";
  input.min = "0";
  input.step = "1";
  input.name = "qol-advancements";
  input.className = "advancements-input";
  input.value = String(
    nonNegativeInteger(actor.getFlag("7thsea-qol", "advancements") ?? 0),
  );
  input.setAttribute("aria-label", game.i18n.localize("QOL.Advancements.Title"));
  input.title = game.i18n.localize("QOL.Advancements.Hint");

  const label = document.createElement("label");
  label.textContent = game.i18n.localize("QOL.Advancements.Title");
  label.append(input);
  block.append(label);

  const wealth = status.querySelector(".wealth-points");
  if (wealth) wealth.after(block);
  else status.append(block);

  input.addEventListener("change", async () => {
    const previous = nonNegativeInteger(actor.getFlag("7thsea-qol", "advancements") ?? 0);
    const next = Number(input.value);
    if (!Number.isInteger(next) || next < 0) {
      input.value = String(previous);
      ui.notifications.warn(game.i18n.localize("QOL.Error.AdvancementsInvalid"));
      return;
    }
    try {
      await actor.setFlag("7thsea-qol", "advancements", next);
    } catch (error) {
      input.value = String(previous);
      saveFailed(error);
    }
  });
});

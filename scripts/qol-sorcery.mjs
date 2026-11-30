import { nonNegativeInteger } from "./qol-state.mjs";

function saveFailed(error) {
  console.error("7th Sea QOL | Saving the Staffilate counter failed.", error);
  ui.notifications.error(game.i18n.localize("QOL.Error.StaffilateSave"));
}

Hooks.on("renderActorSheetV2", (sheet, html) => {
  const actor = sheet.document;
  if (!sheet.isEditable || !["playercharacter", "hero"].includes(actor.type)) return;

  const hasSorte = actor.items.some(
    (item) =>
      item.type === "sorcery" && item.system?.sorctype?.toLowerCase?.() === "sorte",
  );
  if (!hasSorte) return;

  const list = html.querySelector(".tab.sorcery ol.items-list");
  if (!list || html.querySelector(".qol-sorte-staffilate")) return;

  const block = document.createElement("section");
  block.className = "qol-sorte-staffilate";
  block.style.cssText = "margin-top:1rem;padding:0.5rem;border-top:1px solid #999";

  const title = document.createElement("h3");
  title.textContent = game.i18n.localize("QOL.Sorte.Title");
  block.append(title);

  const controls = document.createElement("div");
  controls.className = "staffilate-counter-wrapper";
  controls.style.cssText = "display:flex;align-items:center;justify-content:center;gap:1rem";

  const counter = document.createElement("output");
  counter.className = "staffilate-counter";
  counter.style.cssText = "font-size:2em;font-weight:bold;width:60px;text-align:center";
  counter.textContent = String(
    nonNegativeInteger(actor.getFlag("7thsea-qol", "staffilate") ?? 0),
  );

  const decrement = document.createElement("button");
  decrement.type = "button";
  decrement.className = "staffilate-minus";
  decrement.textContent = "−";
  decrement.setAttribute("aria-label", `${game.i18n.localize("QOL.Sorte.Title")} −1`);

  const increment = document.createElement("button");
  increment.type = "button";
  increment.className = "staffilate-plus";
  increment.textContent = "+";
  increment.setAttribute("aria-label", `${game.i18n.localize("QOL.Sorte.Title")} +1`);

  controls.append(decrement, counter, increment);
  block.append(controls);

  const details = document.createElement("details");
  const summary = document.createElement("summary");
  summary.textContent = game.i18n.localize("QOL.Sorte.Rules.Summary");
  const rules = document.createElement("p");
  rules.textContent = game
    .i18n.localize("QOL.Sorte.Rules.Text")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/?strong>/gi, "");
  rules.style.whiteSpace = "pre-line";
  details.append(summary, rules);
  block.append(details);
  list.after(block);

  let saving = false;
  const changeCounter = async (delta) => {
    if (saving) return;
    saving = true;
    decrement.disabled = true;
    increment.disabled = true;
    const previous = Number(counter.textContent) || 0;
    const next = Math.max(0, previous + delta);
    try {
      await actor.setFlag("7thsea-qol", "staffilate", next);
      counter.textContent = String(next);
    } catch (error) {
      saveFailed(error);
    } finally {
      saving = false;
      decrement.disabled = false;
      increment.disabled = false;
    }
  };

  decrement.addEventListener("click", () => changeCounter(-1));
  increment.addEventListener("click", () => changeCounter(1));
});

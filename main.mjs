// ============================================================================
// 7th Sea – Quality of Life Improvements
// File: main.mjs
// ============================================================================

import { TrackerApp } from "./scripts/tracker.mjs";
import "./scripts/qol-wounds.mjs";
import "./scripts/qol-enrich.mjs"; 
import "./scripts/qol-sorcery.mjs"; 
import "./scripts/qol-advancements.mjs"; 

export const QOL = {
  tracker: null
};

// ============================================================================
// INIT
// ============================================================================
Hooks.once("init", () => {
  console.log("7th Sea QOL | Initializing module…");
  game.qol7thsea = QOL;

  game.settings.register("7thsea-qol", "enableTracker", {
    name: game.i18n.localize("QOL.Settings.EnableTracker.Name"),
    hint: game.i18n.localize("QOL.Settings.EnableTracker.Hint"),
    scope: "world",
    config: true,
    type: Boolean,
    default: true
  });

  game.settings.register("7thsea-qol", "enableWoundsWarning", {
    name: game.i18n.localize("QOL.Settings.EnableWounds.Name"),
    hint: game.i18n.localize("QOL.Settings.EnableWounds.Hint"),
    scope: "world",
    config: true,
    type: Boolean,
    default: true
  });

  game.settings.register("7thsea-qol", "trackedActors", {
    scope: "world",
    config: false,
    type: Array,
    default: []
  });
});

// ============================================================================
// READY
// ============================================================================
Hooks.once("ready", () => {
  console.log("7th Sea QOL | Module ready.");

  if (game.settings.get("7thsea-qol", "enableTracker")) {
    QOL.tracker = new TrackerApp();
    console.log("7th Sea QOL | Initiative Tracker activated.");
  } else {
    console.log("7th Sea QOL | Initiative Tracker disabled by settings.");
  }
});

// ============================================================================
// ADD BUTTON IN ACTOR DIRECTORY
// ============================================================================
Hooks.on("renderActorDirectory", (app, html) => {
  if (!game.settings.get("7thsea-qol", "enableTracker")) return;
  const root = html?.querySelector ? html : app.element;
  const header = root?.querySelector(".directory-header") ?? root;
  if (!header || header.querySelector("[data-qol-open-combat]")) return;

  const button = document.createElement("button");
  button.type = "button";
  button.className = "open-initiative-tracker";
  button.dataset.qolOpenCombat = "true";
  const icon = document.createElement("i");
  icon.className = "fa-solid fa-fire";
  button.append(icon, document.createTextNode(` ${game.i18n.localize("QOL.Tracker.Open")}`));
  button.addEventListener("click", () => game.qol7thsea.tracker.render());
  header.append(button);
});

// ============================================================================
// AUTO-RELOAD 
// ============================================================================
let qolSettingsChanged = false;

Hooks.on("updateSetting", setting => {
  const key = setting?.key ?? setting;
  if (typeof key === "string" && key.startsWith("7thsea-qol")) {
    qolSettingsChanged = true;
  }
});

Hooks.on("closeSettingsConfig", () => {
  if (!qolSettingsChanged) return;
  qolSettingsChanged = false;

  ui.notifications.info("7th Sea QOL: reloading the world to apply the changes…");
  window.location.reload();
});



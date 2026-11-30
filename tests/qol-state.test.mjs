import assert from "node:assert/strict";
import test from "node:test";
import { nonNegativeInteger, woundReminderLines } from "../scripts/qol-state.mjs";
import { TrackerApp } from "../scripts/tracker.mjs";

const localize = (key, data) => (data ? `${key}:${data.bonus}:${data.count}` : key);

test("approach reminders use the actor supplied by the dialog, not the most recently opened sheet", () => {
  const approachActor = {
    type: "hero",
    system: { dwounds: { value: 1 } },
  };
  globalThis.ui = {};

  assert.deepEqual(woundReminderLines(approachActor, [], localize), [
    "QOL.Wounds.HeroFirst",
  ]);
});

test("villain reminders count only heroes with at least two Dramatic Wounds", () => {
  const villain = { type: "villain", system: { dwounds: { value: 0 } } };
  const actors = [
    { type: "hero", system: { dwounds: { value: 2 } } },
    { type: "playercharacter", system: { dwounds: { value: 3 } } },
    { type: "hero", system: { dwounds: { value: 1 } } },
    { type: "villain", system: { dwounds: { value: 4 } } },
  ];

  assert.deepEqual(woundReminderLines(villain, actors, localize), [
    "QOL.Wounds.VillainBonus:4:2",
  ]);
});

test("legacy counter values normalize to a non-negative integer", () => {
  assert.equal(nonNegativeInteger("3.8"), 3);
  assert.equal(nonNegativeInteger("-2"), 0);
  assert.equal(nonNegativeInteger("invalid"), 0);
});

test("the QoL tracker button delegates to Foundry's native Combat Tracker", () => {
  const render = (options) => options;
  globalThis.ui = { combat: { render } };

  assert.deepEqual(new TrackerApp().render(), { force: true });
});

test("opening the tracker reports a missing native Combat Tracker", () => {
  globalThis.ui = {};
  assert.throws(() => new TrackerApp().render(), /Combat Tracker is unavailable/);
});

test("the module does not register a second chat-message initiative handler", async () => {
  const registeredHooks = [];
  globalThis.Hooks = {
    on: (hook) => registeredHooks.push(hook),
    once: (hook) => registeredHooks.push(hook),
  };

  await import(`../main.mjs?hook-test=${Date.now()}`);

  assert.equal(registeredHooks.includes("renderChatMessage"), false);
  assert.equal(registeredHooks.includes("renderChatMessageHTML"), false);
});

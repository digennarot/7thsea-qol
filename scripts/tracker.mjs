export class TrackerApp {
  render() {
    const tracker = ui.combat;
    if (!tracker) throw new Error("The Foundry Combat Tracker is unavailable.");
    return tracker.render({ force: true });
  }
}

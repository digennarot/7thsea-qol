async function enrichEditorContent(document, element, dataPath) {
  const raw = foundry.utils.getProperty(document, dataPath) ?? "";
  if (!raw) return;

  element.innerHTML = await foundry.applications.ux.TextEditor.implementation.enrichHTML(raw, {
    secrets: false,
    documents: true,
    links: true,
    rolls: true,
  });
}

Hooks.on("renderItemSheetV2", async (sheet, html) => {
  const item = sheet.document;
  const description = html.querySelector(".editor-content[data-edit='system.description']");
  if (description) await enrichEditorContent(item, description, "system.description");
});

Hooks.on("renderActorSheetV2", async (sheet, html) => {
  const actor = sheet.document;
  for (const editor of html.querySelectorAll(".editor-content[data-edit^='system.']")) {
    const dataPath = editor.dataset.edit;
    if (dataPath) await enrichEditorContent(actor, editor, dataPath);
  }
});

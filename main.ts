import { Plugin, TFile } from "obsidian";

export default class LastViewedOnFocus extends Plugin {
  async onload() {
    console.log("Loading Last Viewed On Focus plugin");

    // Register event: on tab / leaf focus change
    this.registerEvent(
      this.app.workspace.on("active-leaf-change", async (leaf) => {
        if (!leaf) return;
        const view = leaf.view;
        if (!view) return;
        const file = (view as any).file as TFile;
        if (!file) return;

        // Only for Markdown files
        if (file.extension !== "md") return;

        // Access MetaEdit’s API (cast to any to avoid TS errors)
        const metaedit = (this.app as any).plugins.plugins["metaedit"]?.api;
        if (!metaedit) {
          console.warn("MetaEdit plugin not found; cannot update last_viewed");
          return;
        }

        const datetime = (window as any).moment().format("YYYY-MM-DD HH:mm:ss");

        try {
          await metaedit.update("last_viewed", datetime, file.path);
          // Uncomment if you want feedback in Obsidian:
          // new Notice(`Updated last_viewed for ${file.path}`);
        } catch (err) {
          console.error("Error updating last_viewed:", err);
        }
      })
    );
  }

  onunload() {
    console.log("Unloading Last Viewed On Focus plugin");
  }
}

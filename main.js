"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const obsidian_1 = require("obsidian");
class LastViewedOnFocus extends obsidian_1.Plugin {
    onload() {
        return __awaiter(this, void 0, void 0, function* () {
            console.log("Loading Last Viewed On Focus plugin");
            // Register event: on tab / leaf focus change
            this.registerEvent(this.app.workspace.on("active-leaf-change", (leaf) => __awaiter(this, void 0, void 0, function* () {
                var _a;
                if (!leaf)
                    return;
                const view = leaf.view;
                if (!view)
                    return;
                const file = view.file;
                if (!file)
                    return;
                // Only for Markdown files
                if (file.extension !== "md")
                    return;
                // Access MetaEdit’s API (cast to any to avoid TS errors)
                const metaedit = (_a = this.app.plugins.plugins["metaedit"]) === null || _a === void 0 ? void 0 : _a.api;
                if (!metaedit) {
                    console.warn("MetaEdit plugin not found; cannot update last_viewed");
                    return;
                }
                const datetime = window.moment().format("YYYY-MM-DD HH:mm:ss");
                try {
                    yield metaedit.update("last_viewed", datetime, file.path);
                    // Uncomment if you want feedback in Obsidian:
                    // new Notice(`Updated last_viewed for ${file.path}`);
                }
                catch (err) {
                    console.error("Error updating last_viewed:", err);
                }
            })));
        });
    }
    onunload() {
        console.log("Unloading Last Viewed On Focus plugin");
    }
}
exports.default = LastViewedOnFocus;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibWFpbi5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIm1haW4udHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7QUFBQSx1Q0FBeUM7QUFFekMsTUFBcUIsaUJBQWtCLFNBQVEsaUJBQU07SUFDN0MsTUFBTTs7WUFDVixPQUFPLENBQUMsR0FBRyxDQUFDLHFDQUFxQyxDQUFDLENBQUM7WUFFbkQsNkNBQTZDO1lBQzdDLElBQUksQ0FBQyxhQUFhLENBQ2hCLElBQUksQ0FBQyxHQUFHLENBQUMsU0FBUyxDQUFDLEVBQUUsQ0FBQyxvQkFBb0IsRUFBRSxDQUFPLElBQUksRUFBRSxFQUFFOztnQkFDekQsSUFBSSxDQUFDLElBQUk7b0JBQUUsT0FBTztnQkFDbEIsTUFBTSxJQUFJLEdBQUcsSUFBSSxDQUFDLElBQUksQ0FBQztnQkFDdkIsSUFBSSxDQUFDLElBQUk7b0JBQUUsT0FBTztnQkFDbEIsTUFBTSxJQUFJLEdBQUksSUFBWSxDQUFDLElBQWEsQ0FBQztnQkFDekMsSUFBSSxDQUFDLElBQUk7b0JBQUUsT0FBTztnQkFFbEIsMEJBQTBCO2dCQUMxQixJQUFJLElBQUksQ0FBQyxTQUFTLEtBQUssSUFBSTtvQkFBRSxPQUFPO2dCQUVwQyx5REFBeUQ7Z0JBQ3pELE1BQU0sUUFBUSxHQUFHLE1BQUMsSUFBSSxDQUFDLEdBQVcsQ0FBQyxPQUFPLENBQUMsT0FBTyxDQUFDLFVBQVUsQ0FBQywwQ0FBRSxHQUFHLENBQUM7Z0JBQ3BFLElBQUksQ0FBQyxRQUFRLEVBQUU7b0JBQ2IsT0FBTyxDQUFDLElBQUksQ0FBQyxzREFBc0QsQ0FBQyxDQUFDO29CQUNyRSxPQUFPO2lCQUNSO2dCQUVELE1BQU0sUUFBUSxHQUFJLE1BQWMsQ0FBQyxNQUFNLEVBQUUsQ0FBQyxNQUFNLENBQUMscUJBQXFCLENBQUMsQ0FBQztnQkFFeEUsSUFBSTtvQkFDRixNQUFNLFFBQVEsQ0FBQyxNQUFNLENBQUMsYUFBYSxFQUFFLFFBQVEsRUFBRSxJQUFJLENBQUMsSUFBSSxDQUFDLENBQUM7b0JBQzFELDhDQUE4QztvQkFDOUMsc0RBQXNEO2lCQUN2RDtnQkFBQyxPQUFPLEdBQUcsRUFBRTtvQkFDWixPQUFPLENBQUMsS0FBSyxDQUFDLDZCQUE2QixFQUFFLEdBQUcsQ0FBQyxDQUFDO2lCQUNuRDtZQUNILENBQUMsQ0FBQSxDQUFDLENBQ0gsQ0FBQztRQUNKLENBQUM7S0FBQTtJQUVELFFBQVE7UUFDTixPQUFPLENBQUMsR0FBRyxDQUFDLHVDQUF1QyxDQUFDLENBQUM7SUFDdkQsQ0FBQztDQUNGO0FBdkNELG9DQXVDQyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IFBsdWdpbiwgVEZpbGUgfSBmcm9tIFwib2JzaWRpYW5cIjtcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgTGFzdFZpZXdlZE9uRm9jdXMgZXh0ZW5kcyBQbHVnaW4ge1xuICBhc3luYyBvbmxvYWQoKSB7XG4gICAgY29uc29sZS5sb2coXCJMb2FkaW5nIExhc3QgVmlld2VkIE9uIEZvY3VzIHBsdWdpblwiKTtcblxuICAgIC8vIFJlZ2lzdGVyIGV2ZW50OiBvbiB0YWIgLyBsZWFmIGZvY3VzIGNoYW5nZVxuICAgIHRoaXMucmVnaXN0ZXJFdmVudChcbiAgICAgIHRoaXMuYXBwLndvcmtzcGFjZS5vbihcImFjdGl2ZS1sZWFmLWNoYW5nZVwiLCBhc3luYyAobGVhZikgPT4ge1xuICAgICAgICBpZiAoIWxlYWYpIHJldHVybjtcbiAgICAgICAgY29uc3QgdmlldyA9IGxlYWYudmlldztcbiAgICAgICAgaWYgKCF2aWV3KSByZXR1cm47XG4gICAgICAgIGNvbnN0IGZpbGUgPSAodmlldyBhcyBhbnkpLmZpbGUgYXMgVEZpbGU7XG4gICAgICAgIGlmICghZmlsZSkgcmV0dXJuO1xuXG4gICAgICAgIC8vIE9ubHkgZm9yIE1hcmtkb3duIGZpbGVzXG4gICAgICAgIGlmIChmaWxlLmV4dGVuc2lvbiAhPT0gXCJtZFwiKSByZXR1cm47XG5cbiAgICAgICAgLy8gQWNjZXNzIE1ldGFFZGl04oCZcyBBUEkgKGNhc3QgdG8gYW55IHRvIGF2b2lkIFRTIGVycm9ycylcbiAgICAgICAgY29uc3QgbWV0YWVkaXQgPSAodGhpcy5hcHAgYXMgYW55KS5wbHVnaW5zLnBsdWdpbnNbXCJtZXRhZWRpdFwiXT8uYXBpO1xuICAgICAgICBpZiAoIW1ldGFlZGl0KSB7XG4gICAgICAgICAgY29uc29sZS53YXJuKFwiTWV0YUVkaXQgcGx1Z2luIG5vdCBmb3VuZDsgY2Fubm90IHVwZGF0ZSBsYXN0X3ZpZXdlZFwiKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBkYXRldGltZSA9ICh3aW5kb3cgYXMgYW55KS5tb21lbnQoKS5mb3JtYXQoXCJZWVlZLU1NLUREIEhIOm1tOnNzXCIpO1xuXG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgYXdhaXQgbWV0YWVkaXQudXBkYXRlKFwibGFzdF92aWV3ZWRcIiwgZGF0ZXRpbWUsIGZpbGUucGF0aCk7XG4gICAgICAgICAgLy8gVW5jb21tZW50IGlmIHlvdSB3YW50IGZlZWRiYWNrIGluIE9ic2lkaWFuOlxuICAgICAgICAgIC8vIG5ldyBOb3RpY2UoYFVwZGF0ZWQgbGFzdF92aWV3ZWQgZm9yICR7ZmlsZS5wYXRofWApO1xuICAgICAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgICAgICBjb25zb2xlLmVycm9yKFwiRXJyb3IgdXBkYXRpbmcgbGFzdF92aWV3ZWQ6XCIsIGVycik7XG4gICAgICAgIH1cbiAgICAgIH0pXG4gICAgKTtcbiAgfVxuXG4gIG9udW5sb2FkKCkge1xuICAgIGNvbnNvbGUubG9nKFwiVW5sb2FkaW5nIExhc3QgVmlld2VkIE9uIEZvY3VzIHBsdWdpblwiKTtcbiAgfVxufVxuIl19
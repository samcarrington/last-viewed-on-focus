# Last Viewed On Focus

Updates the frontmatter field `last_viewed:` in Markdown files whenever you switch to a tab or open a note that’s already open (i.e. leaf focus change).

## Requirements

- [MetaEdit](https://github.com/chhoumann/MetaEdit) plugin installed and enabled.
- The notes should have frontmatter (YAML) — the plugin will add/update `last_viewed:` field in it.

## Installation

1. Put this plugin folder into `.obsidian/plugins/last-viewed-on-focus/`
2. Run `npm install` (if using dependencies), then `npm run build` to compile (to JavaScript) in that folder.
3. Enable the plugin via Obsidian’s Community Plugins.

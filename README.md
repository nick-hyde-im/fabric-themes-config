# fabric-themes-config

Generates per-brand design token JSON files (colours, fonts, text styles) by compiling SCSS variables from the `@immediate_media/themes` and `@immediate_media/foundations` packages.

## Prerequisites

Node.js and npm installed. Then install dependencies:

```sh
npm install
```

## Running the script

```sh
node generate-colours.js
```

No build step is required — the script runs directly via Node's native ESM support (`"type": "module"` in `package.json`).

## How it works

1. **Fallback values** — variables from the shared `@immediate_media/foundations` SCSS files are parsed first and used as defaults for all brands.

2. **Per-brand overrides** — for each brand, the equivalent brand-specific SCSS files from `@immediate_media/themes` are parsed and merged on top of the fallbacks, so brand values always win.

3. **Text variable resolution** — text variables frequently reference colour and font variables (e.g. `$text-body-color: $color--base--grey`). To ensure these cross-file references resolve correctly, the SCSS files are passed to the compiler in a specific order:
   - Brand colour & font files first (so brand values take priority)
   - Foundation colour & font files second (fallbacks)
   - Brand text file (if it exists), then foundation text file last

4. **Output** — compiled values are written as plain JSON objects keyed by variable name (the leading `$` is stripped).

## Outputs

For each brand, three files are written to `dist/config/brand/<brand>/`:

| File | Contents |
|---|---|
| `colours.json` | All `$color--*` variables, brand overrides merged over foundation defaults |
| `fonts.json` | All `$font-*` / `$*-font-*` variables, brand overrides merged over foundation defaults |
| `text.json` | All `$text-*` variables, with colour and font cross-references fully resolved |

### Supported brands

| Key | Theme |
|---|---|
| `bbcgoodfood` | BBC Good Food |
| `easycook` | Easy Cook |
| `gardenersworld` | Gardeners' World |
| `historyextra` | HistoryExtra |
| `madeformums` | Made for Mums |
| `matchoftheday` | Match of the Day |
| `olivemagazine` | Olive Magazine |
| `radiotimes` | Radio Times |
| `slate` | Slate |
| `topgear` | Top Gear |

### Example output structure

```
dist/
└── config/
    └── brand/
        ├── bbcgoodfood/
        │   ├── colours.json
        │   ├── fonts.json
        │   └── text.json
        ├── radiotimes/
        │   ├── colours.json
        │   ├── fonts.json
        │   └── text.json
        └── ...
```

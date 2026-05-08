// Eagerly import all brand config JSON files from the dist directory.
// Vite resolves these at build time via Rollup; the dev server needs
// server.fs.allow: ['..'] (set in vite.config.js) to serve them.
const colourModules = import.meta.glob(
  '../../../dist/config/brand/*/colours.json',
  { eager: true }
)
const fontModules = import.meta.glob(
  '../../../dist/config/brand/*/fonts.json',
  { eager: true }
)
const textModules = import.meta.glob(
  '../../../dist/config/brand/*/text.json',
  { eager: true }
)

const BRAND_NAMES = {
  bbcgoodfood: 'BBC Good Food',
  easycook: 'easyCook',
  gardenersworld: "Gardeners' World",
  historyextra: 'HistoryExtra',
  madeformums: 'Made for Mums',
  matchoftheday: 'Match of the Day',
  olivemagazine: 'Olive Magazine',
  radiotimes: 'Radio Times',
  slate: 'Slate',
  topgear: 'Top Gear',
}

// Adobe Fonts kit IDs sourced from @immediate_media/site-config
const ADOBE_FONTS_IDS = {
  bbcgoodfood: 'xij0cqx',
  easycook: 'xij0cqx',
  gardenersworld: 'jrx3jsy',
  historyextra: 'jgm6vxd',
  madeformums: 'sqa2rfw',
  matchoftheday: 'yex1txn',
  olivemagazine: 'xnp5lep',
  radiotimes: 'fer7rij',
  slate: 'sts5pxq',
  topgear: 'wcy5yrn',
}

function extractId(path, filename) {
  const match = path.match(new RegExp(`brand/([^/]+)/${filename}`))
  return match ? match[1] : null
}

export const brands = Object.entries(colourModules)
  .map(([path, module]) => {
    const id = extractId(path, 'colours.json')
    if (!id) return null

    const fontsPath = path.replace('colours.json', 'fonts.json')
    const textPath = path.replace('colours.json', 'text.json')

    return {
      id,
      name: BRAND_NAMES[id] ?? id,
      adobeFontsId: ADOBE_FONTS_IDS[id] ?? null,
      colours: module.default,
      fonts: fontModules[fontsPath]?.default ?? {},
      text: textModules[textPath]?.default ?? {},
    }
  })
  .filter(Boolean)
  .sort((a, b) => a.name.localeCompare(b.name))

export function getBrandById(id) {
  return brands.find((b) => b.id === id)
}

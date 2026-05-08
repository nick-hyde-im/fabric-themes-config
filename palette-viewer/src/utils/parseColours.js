/**
 * Expand a 3-digit hex to 6-digit and parse to r/g/b integers.
 * Returns null for "transparent" or unrecognised values.
 */
export function hexToRgb(hex) {
  if (!hex || hex === 'transparent') return null

  const shorthand = /^#([a-f\d])([a-f\d])([a-f\d])$/i
  const full = hex.replace(shorthand, (_, r, g, b) => `#${r}${r}${g}${g}${b}${b}`)

  const result = /^#([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(full)
  if (!result) return null

  return {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16),
  }
}

export function formatRgb(hex) {
  const rgb = hexToRgb(hex)
  return rgb ? `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})` : null
}

/**
 * Group a flat colour object (keyed "color--{category}--{rest}") by category.
 * Returns { [category]: Array<{ key, value }> }
 */
export function parseColoursIntoGroups(colours) {
  const groups = {}

  for (const [key, value] of Object.entries(colours)) {
    const withoutPrefix = key.replace(/^color--/, '')
    const dashIndex = withoutPrefix.indexOf('--')
    const category =
      dashIndex === -1 ? withoutPrefix : withoutPrefix.slice(0, dashIndex)

    if (!groups[category]) {
      groups[category] = []
    }
    groups[category].push({ key, value })
  }

  return groups
}

export function formatCategoryName(category) {
  return category.charAt(0).toUpperCase() + category.slice(1)
}

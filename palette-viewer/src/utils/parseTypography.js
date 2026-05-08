/**
 * Canonical text style names, in display order.
 * Any key in text.json that starts with one of these names is grouped here.
 */
const HEADING_STYLES = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'h7']
const SECTION_HEADING_STYLES = ['section-heading-1', 'section-heading-2']
const BODY_STYLES = [
  'body-copy-large',
  'body-copy',
  'body-copy-small',
  'body-copy-extra-small',
]
const LINK_STYLES = ['link']

export const TEXT_GROUPS = [
  { key: 'headings', label: 'Headings', styles: HEADING_STYLES },
  {
    key: 'section-headings',
    label: 'Section Headings',
    styles: SECTION_HEADING_STYLES,
  },
  { key: 'body', label: 'Body Copy', styles: BODY_STYLES },
  { key: 'links', label: 'Links', styles: LINK_STYLES },
]

/**
 * Returns the first font name from a CSS font-family stack.
 * e.g. "silva-display, Georgia, Times, serif" → "silva-display"
 */
export function firstFontName(stack) {
  if (!stack) return ''
  return stack.split(',')[0].trim().replace(/['"]/g, '')
}

/**
 * Converts a style name like "body-copy-large" → "Body Copy Large"
 * or "h1" → "H1", "section-heading-2" → "Section Heading 2"
 */
export function formatStyleLabel(name) {
  return name
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
}

/**
 * Parse text.json + fonts.json into a map of style-name → style object.
 * Only produces entries for the known canonical styles.
 */
export function parseTextStyles(textJson, fontsJson) {
  const headingFont = fontsJson['headings-font-family'] ?? ''
  const bodyFont = fontsJson['body-font-family'] ?? ''

  // Flatten all text-{name}--{property} entries into a map
  const props = {}
  for (const [key, value] of Object.entries(textJson)) {
    const match = key.match(/^text-(.+?)--(.+)$/)
    if (!match) continue
    const [, styleName, prop] = match
    if (!props[styleName]) props[styleName] = {}
    props[styleName][prop] = value
  }

  const allCanonical = [
    ...HEADING_STYLES,
    ...SECTION_HEADING_STYLES,
    ...BODY_STYLES,
    ...LINK_STYLES,
  ]

  const styles = {}
  for (const name of allCanonical) {
    const p = props[name] ?? {}
    const isHeading =
      HEADING_STYLES.includes(name) || SECTION_HEADING_STYLES.includes(name)
    const fallbackFont = isHeading ? headingFont : bodyFont

    styles[name] = {
      name,
      label: formatStyleLabel(name),
      cssKey: `text-${name}`,
      fontFamily: p['font-family'] || fallbackFont,
      fontSize: p['font-size'] || '16px',
      fontWeight: p['font-weight'] || 'normal',
      lineHeight: p['line-height'] || 'normal',
      letterSpacing: p['letter-spacing'] || 'normal',
      textTransform: p['text-transform'] || 'none',
      color: p['color'] || undefined,
    }
  }

  return styles
}

/**
 * Returns TEXT_GROUPS with their `styles` array populated with parsed style objects.
 */
export function getGroupedTextStyles(textJson, fontsJson) {
  const styles = parseTextStyles(textJson, fontsJson)
  return TEXT_GROUPS.map((group) => ({
    ...group,
    styles: group.styles.map((name) => styles[name]).filter(Boolean),
  }))
}

/**
 * Build an inline React style object from a parsed text style.
 */
export function styleToCSS(style) {
  const css = {
    fontFamily: style.fontFamily || undefined,
    fontSize: style.fontSize || undefined,
    fontWeight: style.fontWeight !== 'normal' ? style.fontWeight : undefined,
    lineHeight: style.lineHeight !== 'normal' ? style.lineHeight : undefined,
    letterSpacing:
      style.letterSpacing !== 'normal' ? style.letterSpacing : undefined,
    textTransform:
      style.textTransform !== 'none' ? style.textTransform : undefined,
    color: style.color || undefined,
  }
  // Strip undefined keys
  return Object.fromEntries(Object.entries(css).filter(([, v]) => v !== undefined))
}

import { useEffect } from 'react'

// Track which kits have already been injected so we don't duplicate <link> tags
const loadedKits = new Set()

/**
 * Injects an Adobe Fonts (Typekit) stylesheet for the given kit ID.
 * Idempotent — calling with the same kit ID multiple times is safe.
 */
export function useAdobeFonts(kitId) {
  useEffect(() => {
    if (!kitId || loadedKits.has(kitId)) return

    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = `https://use.typekit.net/${kitId}.css`
    document.head.appendChild(link)
    loadedKits.add(kitId)
  }, [kitId])
}

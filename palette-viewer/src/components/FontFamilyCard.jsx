import { firstFontName } from '../utils/parseTypography'

/**
 * A standalone card for a font-family entry from fonts.json.
 * Visually mirrors the ColourCard — fixed preview area + info strip below.
 */
function FontFamilyCard({ label, value, cssKey }) {
  const fontName = firstFontName(value)
  const fallbackStart = value.indexOf(',')
  const fallback = fallbackStart !== -1 ? value.slice(fallbackStart + 1).trim() : ''

  const previewStyle = { fontFamily: value, fontSize: '22px', lineHeight: '1.4' }

  return (
    <div className="type-card">
      <div className="type-card__preview type-card__preview--font" aria-hidden="true">
        <span style={previewStyle}>The fox jumped over the mat</span>
      </div>
      <div className="type-card__info">
        <span className="type-card__label">{label}</span>
        <span className="type-card__key" title={cssKey}>
          {cssKey}
        </span>
        <span className="type-card__size-font">{fontName}</span>
        {fallback && (
          <span className="type-card__weight" title={value}>
            fallback: {firstFontName(fallback)}
          </span>
        )}
      </div>
    </div>
  )
}

export default FontFamilyCard

import { formatRgb } from '../utils/parseColours'

function ColourCard({ colorKey, value }) {
  const isTransparent = value === 'transparent'
  const rgb = formatRgb(value)

  // Determine a readable label for the variant (everything after category)
  const label = colorKey.replace(/^color--[^-]+-?-?/, '').replace(/^-/, '') || colorKey

  return (
    <div className="colour-card">
      <div
        className={`colour-swatch${isTransparent ? ' colour-swatch--transparent' : ''}`}
        style={isTransparent ? {} : { backgroundColor: value }}
        aria-label={value}
      />
      <div className="colour-info">
        <span className="colour-key" title={colorKey}>
          {colorKey}
        </span>
        <span className="colour-hex">{isTransparent ? 'transparent' : value}</span>
        {rgb ? (
          <span className="colour-rgb">{rgb}</span>
        ) : (
          <span className="colour-rgb colour-rgb--muted">—</span>
        )}
      </div>
    </div>
  )
}

export default ColourCard

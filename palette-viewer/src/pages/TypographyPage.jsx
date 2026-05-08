import { useParams } from 'react-router-dom'
import { getBrandById } from '../data/brands'
import { getGroupedTextStyles } from '../utils/parseTypography'
import TypographyGroup from '../components/TypographyGroup'
import FontFamilyCard from '../components/FontFamilyCard'

function TypographyPage() {
  const { brandId } = useParams()
  const brand = getBrandById(brandId)

  if (!brand) return null

  const { fonts, text } = brand
  const groups = getGroupedTextStyles(text, fonts)
  const totalStyles = groups.reduce((sum, g) => sum + g.styles.length, 0)

  const hasFonts =
    fonts['headings-font-family'] || fonts['body-font-family']

  return (
    <div className="page-content">
      <p className="page-meta">
        {groups.length} groups &middot; {totalStyles} styles
        {brand.adobeFontsId && (
          <span className="page-meta__badge">
            Adobe Fonts kit: {brand.adobeFontsId}
          </span>
        )}
      </p>

      <div className="brand-groups">
        {/* ── Font families ─────────────────────────────────── */}
        {hasFonts && (
          <section className="colour-group">
            <h2 className="colour-group__title">
              Font Families
              <span className="colour-group__count">
                {[fonts['headings-font-family'], fonts['body-font-family']].filter(Boolean).length}
              </span>
            </h2>
            <div className="type-grid">
              {fonts['headings-font-family'] && (
                <FontFamilyCard
                  label="Heading font"
                  cssKey="headings-font-family"
                  value={fonts['headings-font-family']}
                />
              )}
              {fonts['body-font-family'] && (
                <FontFamilyCard
                  label="Body font"
                  cssKey="body-font-family"
                  value={fonts['body-font-family']}
                />
              )}
            </div>
          </section>
        )}

        {/* ── Text style groups ─────────────────────────────── */}
        {groups.map((group) => (
          <TypographyGroup
            key={group.key}
            label={group.label}
            styles={group.styles}
          />
        ))}
      </div>
    </div>
  )
}

export default TypographyPage

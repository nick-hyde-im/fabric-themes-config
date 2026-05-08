import { styleToCSS, firstFontName } from '../utils/parseTypography'

const SAMPLE_TEXT = 'The fox jumped over the mat'

function TypographyCard({ style }) {
  const cssStyle = styleToCSS(style)
  const fontName = firstFontName(style.fontFamily)

  return (
    <div className="type-card">
      <div className="type-card__preview" aria-hidden="true">
        <span style={cssStyle}>{SAMPLE_TEXT}</span>
      </div>
      <div className="type-card__info">
        <span className="type-card__key" title={style.cssKey}>
          {style.cssKey}
        </span>
        <span className="type-card__size-font">
          {style.fontSize}
          {style.fontFamily ? ` · ${fontName}` : ''}
        </span>
        <span className="type-card__weight">
          weight: {style.fontWeight}
          {style.lineHeight && style.lineHeight !== 'normal'
            ? ` · lh: ${style.lineHeight}`
            : ''}
        </span>
      </div>
    </div>
  )
}

export default TypographyCard

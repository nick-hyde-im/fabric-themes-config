import TypographyCard from './TypographyCard'

function TypographyGroup({ label, styles }) {
  if (!styles || styles.length === 0) return null

  return (
    <section className="colour-group">
      <h2 className="colour-group__title">
        {label}
        <span className="colour-group__count">{styles.length}</span>
      </h2>
      <div className="type-grid">
        {styles.map((style) => (
          <TypographyCard key={style.name} style={style} />
        ))}
      </div>
    </section>
  )
}

export default TypographyGroup

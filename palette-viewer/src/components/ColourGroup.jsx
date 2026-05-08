import ColourCard from './ColourCard'
import { formatCategoryName } from '../utils/parseColours'

function ColourGroup({ category, colours }) {
  return (
    <section className="colour-group">
      <h2 className="colour-group__title">
        {formatCategoryName(category)}
        <span className="colour-group__count">{colours.length}</span>
      </h2>
      <div className="colour-grid">
        {colours.map(({ key, value }) => (
          <ColourCard key={key} colorKey={key} value={value} />
        ))}
      </div>
    </section>
  )
}

export default ColourGroup

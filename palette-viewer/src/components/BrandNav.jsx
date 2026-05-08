import { NavLink, useParams } from 'react-router-dom'
import { brands } from '../data/brands'

function BrandNav() {
  const { brandId } = useParams()

  return (
    <aside className="sidebar">
      <div className="sidebar__header">
        <p className="sidebar__eyebrow">Immediate Media</p>
        <h1 className="sidebar__title">Colour Palettes</h1>
      </div>
      <nav className="sidebar__nav" aria-label="Brand navigation">
        {brands.map((brand) => (
          <NavLink
            key={brand.id}
            to={`/brand/${brand.id}/colours`}
            className={`sidebar__link${brand.id === brandId ? ' sidebar__link--active' : ''}`}
          >
            {brand.name}
          </NavLink>
        ))}
      </nav>
      <div className="sidebar__footer">
        <span>{brands.length} brands</span>
      </div>
    </aside>
  )
}

export default BrandNav

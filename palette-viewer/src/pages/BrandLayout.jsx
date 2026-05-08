import { NavLink, Outlet, useParams, Navigate } from 'react-router-dom'
import { getBrandById } from '../data/brands'
import { useAdobeFonts } from '../hooks/useAdobeFonts'

function BrandLayout() {
  const { brandId } = useParams()
  const brand = getBrandById(brandId)

  useAdobeFonts(brand?.adobeFontsId)

  if (!brand) {
    return <Navigate to="/" replace />
  }

  const colourCount = Object.keys(brand.colours).length
  const textCount = Object.keys(brand.text).length

  return (
    <div className="brand-layout">
      <header className="brand-header">
        <h1 className="brand-header__name">{brand.name}</h1>
        <nav className="brand-header__tabs" aria-label="Brand sections">
          <NavLink
            to={`/brand/${brandId}/colours`}
            className={({ isActive }) =>
              `brand-tab${isActive ? ' brand-tab--active' : ''}`
            }
          >
            Colours
            <span className="brand-tab__count">{colourCount}</span>
          </NavLink>
          <NavLink
            to={`/brand/${brandId}/typography`}
            className={({ isActive }) =>
              `brand-tab${isActive ? ' brand-tab--active' : ''}`
            }
          >
            Typography
            <span className="brand-tab__count">{textCount}</span>
          </NavLink>
        </nav>
      </header>

      <Outlet />
    </div>
  )
}

export default BrandLayout

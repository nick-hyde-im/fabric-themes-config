import { useParams } from 'react-router-dom'
import { getBrandById } from '../data/brands'
import { parseColoursIntoGroups } from '../utils/parseColours'
import ColourGroup from '../components/ColourGroup'

function ColoursPage() {
  const { brandId } = useParams()
  const brand = getBrandById(brandId)

  if (!brand) return null

  const groups = parseColoursIntoGroups(brand.colours)
  const categoryCount = Object.keys(groups).length
  const totalColours = Object.values(groups).reduce(
    (sum, arr) => sum + arr.length,
    0
  )

  return (
    <div className="page-content">
      <p className="page-meta">
        {categoryCount} {categoryCount === 1 ? 'category' : 'categories'} &middot;{' '}
        {totalColours} colours
      </p>

      <div className="brand-groups">
        {Object.entries(groups).map(([category, colours]) => (
          <ColourGroup key={category} category={category} colours={colours} />
        ))}
      </div>
    </div>
  )
}

export default ColoursPage

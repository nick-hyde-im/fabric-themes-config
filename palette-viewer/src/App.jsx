import { Routes, Route, Navigate } from 'react-router-dom'
import BrandNav from './components/BrandNav'
import BrandLayout from './pages/BrandLayout'
import ColoursPage from './pages/ColoursPage'
import TypographyPage from './pages/TypographyPage'
import { brands } from './data/brands'

function App() {
  const firstBrand = brands[0]?.id

  return (
    <div className="app">
      <BrandNav />
      <main className="main-content">
        <Routes>
          <Route
            path="/"
            element={<Navigate to={`/brand/${firstBrand}/colours`} replace />}
          />
          <Route path="/brand/:brandId" element={<BrandLayout />}>
            <Route path="colours" element={<ColoursPage />} />
            <Route path="typography" element={<TypographyPage />} />
          </Route>
        </Routes>
      </main>
    </div>
  )
}

export default App

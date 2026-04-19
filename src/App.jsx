import { AnimatePresence } from 'framer-motion'
import { Route, Routes, useLocation } from 'react-router-dom'
import AppLayout from './layouts/AppLayout'
import AboutPage from './pages/AboutPage'
import ForecastPage from './pages/ForecastPage'
import HomePage from './pages/HomePage'
import MapsPage from './pages/MapsPage'
import NotFoundPage from './pages/NotFoundPage'
import SavedCitiesPage from './pages/SavedCitiesPage'

function App() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route element={<AppLayout />}>
          <Route index element={<HomePage />} />
          <Route path="/forecast" element={<ForecastPage />} />
          <Route path="/maps" element={<MapsPage />} />
          <Route path="/saved-cities" element={<SavedCitiesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </AnimatePresence>
  )
}

export default App

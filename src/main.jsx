import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import 'leaflet/dist/leaflet.css'
import App from './App'
import { WeatherDataProvider } from './context/WeatherDataContext'
import { WeatherPreferencesProvider } from './context/WeatherPreferencesContext'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <WeatherPreferencesProvider>
      <WeatherDataProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </WeatherDataProvider>
    </WeatherPreferencesProvider>
  </StrictMode>,
)

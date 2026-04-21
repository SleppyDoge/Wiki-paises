import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './componets/MainPage/App.jsx'
import Details from './componets/DetailsPage/Details.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Details />
  </StrictMode>,
)

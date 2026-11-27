import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/variables.css'
import './styles/globals.css'
import App from './App'

const rootEl = document.getElementById('root')
if (rootEl === null) {
  throw new Error('Root element #root not found in document.')
}

createRoot(rootEl).render(
  <StrictMode>
    <App />
  </StrictMode>,
)


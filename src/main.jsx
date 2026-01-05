import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
// nimport ErrorBoundary from './ErrorBoundary'; // Assuming you saved the above as ErrorBoundary.js


createRoot(document.getElementById('root')).render(
  <StrictMode>
    
    <App />
    {/* <ErrorBoundary/> */}
  </StrictMode>,
)

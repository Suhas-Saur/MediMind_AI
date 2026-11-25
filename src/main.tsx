import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// Purge any legacy stale mock data from previous browser sessions
try {
  const stale = localStorage.getItem('medimind_user_profile');
  if (stale && (stale.includes('Johnathan') || stale.includes('Miller') || stale.includes('usr_001') || stale.includes('usr_default'))) {
    localStorage.removeItem('medimind_user_profile');
    localStorage.removeItem('medimind_google_user');
  }
} catch {}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

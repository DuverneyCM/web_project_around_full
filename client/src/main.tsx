import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom';
import './index.css'
import App from './components/App.tsx'
import { AuthProvider } from './contexts/AuthProvider.tsx';
import { getCurrentUser } from "./utils/auth";

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AuthProvider getCurrentUser={getCurrentUser}>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)

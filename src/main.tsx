import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// Old bookmarks use fragments, which are never sent to the hosting provider.
const legacyLinks = new Map([
  ['/#solucoes', '/#servicos'],
  ['/#problemas', '/#servicos'],
  ['/#processo', '/especialidades#service-process-title'],
  ['/#prova', '/prova'],
  ['/#contact-form', '/#contato'],
  ['/projetos#plataforma-vear', '/projetos#vear-b2g'],
  ['/projetos#automacao-documentos', '/projetos#horus'],
])
const destination = legacyLinks.get(location.pathname + location.hash)
if (destination) {
  const url = new URL(destination, location.origin)
  url.search = location.search
  history.replaceState(history.state, '', url)
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

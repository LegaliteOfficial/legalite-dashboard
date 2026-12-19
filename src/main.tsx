import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './app/globals.css'
import { Providers } from './app/providers'
import { App } from './app/App'
import { installStaleBuildReload } from './lib/stale-build-reload'

installStaleBuildReload()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Providers>
        <App />
      </Providers>
    </BrowserRouter>
  </StrictMode>,
)

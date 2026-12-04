import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { GameProvider } from './game/GameContext.jsx'
import { ThemeProvider } from './game/ThemeContext.jsx'
import App from './App.jsx'
import './styles/tokens.css'
import './styles/global.css'
import './components/Pill.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <GameProvider>
          <App />
        </GameProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>,
)

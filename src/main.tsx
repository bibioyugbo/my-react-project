import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import ScoreTracker from "./ReactHooks.tsx";

createRoot(document.getElementById('root')!).render(

  <StrictMode >
      <ScoreTracker/>
  </StrictMode>,
)

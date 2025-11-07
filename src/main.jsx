import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Geminicont from './context/context.jsx'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <Geminicont>
    <App />
  </Geminicont>,
)

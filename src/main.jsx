import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Login from './components/loginpage/login.jsx'



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Login/>
  
  </StrictMode>,
)

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Header from './Components/Header.jsx'
import App from './App.jsx'
import StudentCard from './Components/StudentCard.jsx'
import Home from './Home.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
   <Header/>
   <BrowserRouter>
    <App />
    <Home/>
    </BrowserRouter>
    <StudentCard/>
  </StrictMode>
) 

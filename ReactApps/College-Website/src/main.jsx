import { StrictMode } from 'react'
import { createRoot} from "react-dom/client"
import './index.css'
import App from './App.jsx'
import AboutCollege from './Components/AboutCollege.jsx'
import Admission from './Components/Admission.jsx'
import Department from './Components/Department.jsx'
import Faculty from './Components/Faculty.jsx'
import Home from './Components/Home.jsx'
import { BrowserRouter } from 'react-router-dom'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Home/>
    <App />
    <AboutCollege/>
    <Admission/>
    <Department/>
    <Faculty/>
  </StrictMode>,
)

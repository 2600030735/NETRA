
import { BrowserRouter, Link, Routes, Route } from "react-router-dom";

import Home from "./Components/Home.jsx";
import Department from "./Components/Department.jsx";
import Admission from "./Components/Admission.jsx";
import Faculty from "./Components/Faculty.jsx";
import AboutCollege from "./Components/AboutCollege.jsx";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div>
        <nav>
          <h2>KL College</h2>

          <Link to="/">Home</Link>
          <Link to="/department">Department</Link>
          <Link to="/admission">Admission</Link>
          <Link to="/faculty">Faculty</Link>
          <Link to="/about">About</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/department" element={<Department />} />
          <Route path="/admission" element={<Admission />} />
          <Route path="/faculty" element={<Faculty />} />
          <Route path="/about" element={<AboutCollege />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;

import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import Home from './pages/Home/Home';
import Lavouras from './pages/Lavouras/Lavouras';
import DetalhesLavoura from './pages/Lavouras/DetalhesLavoura';
import Bioinsumos from './pages/Bioinsumos/Bioinsumos';
import Planejamento from './pages/Planejamento/Planejamento';
import './App.css';

import { FaHome, FaSeedling, FaFlask, FaCalendarAlt } from 'react-icons/fa';

function App() {
  return (
    <Router>
      <div className="app-container">
        <main className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/lavouras" element={<Lavouras />} />
            <Route path="/lavouras/:id" element={<DetalhesLavoura />} />
            <Route path="/bioinsumos" element={<Bioinsumos />} />
            <Route path="/planejamento" element={<Planejamento />} />
          </Routes>
        </main>

        <nav className="navbar">
          <NavLink to="/" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <FaHome className="nav-icon" />
            <span>Home</span>
          </NavLink>
          <NavLink to="/lavouras" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <FaSeedling className="nav-icon" />
            <span>Lavouras</span>
          </NavLink>
          <NavLink to="/bioinsumos" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <FaFlask className="nav-icon" />
            <span>Bioinsumos</span>
          </NavLink>
          <NavLink to="/planejamento" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <FaCalendarAlt className="nav-icon" />
            <span>Planejamento</span>
          </NavLink>
        </nav>
      </div>
    </Router>
  );
}

export default App;

import { Routes, Route, Link, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Info from './pages/Info';
import AgentView from './pages/AgentView';
import './app.css';

function App() {
  const location = useLocation();

  return (
    <div className="app-container">
      {/* Floating pill navigation */}
      <nav className="navbar">
        <div className="nav-pill">
          <Link to="/" className="logo">
            <span className="logo-text">tome.</span>
          </Link>
          
          <div className="nav-links">
            <Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link>
            <Link to="/info" className={location.pathname === '/info' ? 'active' : ''}>About</Link>
            <Link to="/agent" className={location.pathname === '/agent' ? 'active' : ''}>Initialize</Link>
          </div>

          <Link to="/agent" className="btn-primary">
            Launch Agent
          </Link>
        </div>
      </nav>
      
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/info" element={<Info />} />
          <Route path="/agent" element={<AgentView />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;

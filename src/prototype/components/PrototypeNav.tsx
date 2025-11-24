import { Link, useLocation } from 'react-router-dom';
import './PrototypeNav.css';

const PrototypeNav = () => {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <nav className="prototype-nav">
      <Link to="/app" className={`nav-item ${isActive('/app') ? 'active' : ''}`}>
        <span className="nav-icon">📊</span>
        <span className="nav-label">Dashboard</span>
      </Link>
      <Link to="/app/expenses" className={`nav-item ${isActive('/app/expenses') ? 'active' : ''}`}>
        <span className="nav-icon">💸</span>
        <span className="nav-label">Expenses</span>
      </Link>
      <Link to="/app/goals" className={`nav-item ${isActive('/app/goals') ? 'active' : ''}`}>
        <span className="nav-icon">🎯</span>
        <span className="nav-label">Goals</span>
      </Link>
      <Link to="/app/tips" className={`nav-item ${isActive('/app/tips') ? 'active' : ''}`}>
        <span className="nav-icon">💡</span>
        <span className="nav-label">Tips</span>
      </Link>
      <Link to="/app/achievements" className={`nav-item ${isActive('/app/achievements') ? 'active' : ''}`}>
        <span className="nav-icon">🏆</span>
        <span className="nav-label">Badges</span>
      </Link>
      <Link to="/" className="nav-item nav-exit">
        <span className="nav-icon">←</span>
        <span className="nav-label">Website</span>
      </Link>
    </nav>
  );
};

export default PrototypeNav;

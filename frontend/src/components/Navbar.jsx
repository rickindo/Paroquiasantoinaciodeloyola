import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import './Navbar.css';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const isAdmin = !!localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
    window.location.reload();
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <h1>Paróquia <span className="text-gold">Santo Inácio de Loyola</span></h1>
        </Link>
        
        <div className={`navbar-menu ${isOpen ? 'active' : ''}`}>
          <Link to="/" className="nav-link" onClick={() => setIsOpen(false)}>Página Inicial</Link>
          <Link to="/pastorais" className="nav-link" onClick={() => setIsOpen(false)}>Pastorais</Link>
          <Link to="/galeria" className="nav-link" onClick={() => setIsOpen(false)}>Galeria</Link>
          <Link to="/historia" className="nav-link" onClick={() => setIsOpen(false)}>Nossa História</Link>
          {isAdmin && (
            <>
              <Link to="/admin" className="nav-link" onClick={() => setIsOpen(false)}>Painel</Link>
              <button className="nav-link" onClick={handleLogout}>Sair</button>
            </>
          )}
          {!isAdmin && (
            <Link to="/admin/login" className="nav-link btn btn-primary" onClick={() => setIsOpen(false)}>
              Admin
            </Link>
          )}
        </div>

        <div className={`hamburger ${isOpen ? 'active' : ''}`} onClick={() => setIsOpen(!isOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  );
}

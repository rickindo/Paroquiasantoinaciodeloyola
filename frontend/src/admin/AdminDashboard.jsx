import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminDashboard.css';

export default function AdminDashboard({ user }) {
  const navigate = useNavigate();

  const menuItems = [
    { id: 'news', label: 'Notícias', icon: 'fa-newspaper', path: '/admin/news' },
    { id: 'pastorals', label: 'Pastorais', icon: 'fa-church', path: '/admin/pastorals' },
    { id: 'gallery', label: 'Galeria', icon: 'fa-images', path: '/admin/gallery' },
    { id: 'pages', label: 'Páginas', icon: 'fa-file-alt', path: '/admin/pages' }
  ];

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/admin/login');
  };

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="sidebar-header">
          <h2>Admin</h2>
          <p className="user-info">{user?.name || 'Administrador'}</p>
        </div>

        <nav className="sidebar-menu">
          {menuItems.map(item => (
            <a
              key={item.id}
              href={item.path}
              className="menu-item"
              onClick={() => navigate(item.path)}
            >
              <i className={`fas ${item.icon}`}></i>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="sidebar-footer">
          <a href="/" className="menu-item">
            <i className="fas fa-globe"></i>
            Ver Site
          </a>
          <button className="menu-item logout-btn" onClick={handleLogout}>
            <i className="fas fa-sign-out-alt"></i>
            Sair
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <div className="admin-header">
          <h1>Painel de Controle</h1>
          <p>Bem-vindo ao painel administrativo da Paróquia Santo Inácio de Loyola</p>
        </div>

        <div className="dashboard-grid">
          {menuItems.map(item => (
            <div key={item.id} className="dashboard-card" onClick={() => navigate(item.path)}>
              <div className="card-icon">
                <i className={`fas ${item.icon}`}></i>
              </div>
              <h3>{item.label}</h3>
              <p>Gerenciar {item.label.toLowerCase()}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

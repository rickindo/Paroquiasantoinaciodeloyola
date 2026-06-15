import { useNavigate } from 'react-router-dom';
import '../AdminDashboard.css';

export default function AdminLayout({ children }) {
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
        </div>

        <nav className="sidebar-menu">
          <a href="/admin" className="menu-item" onClick={(e) => {
            e.preventDefault();
            navigate('/admin');
          }}>
            <i className="fas fa-home"></i>
            Dashboard
          </a>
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
        {children}
      </main>
    </div>
  );
}

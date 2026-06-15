import './styles/global.css';
import './styles/theme.css';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

// Public Pages
import Home from './pages/Home';
import Pastorals from './pages/Pastorals';
import PastoralDetail from './pages/PastoralDetail';
import Gallery from './pages/Gallery';
import History from './pages/History';

// Admin Pages
import AdminDashboard from './admin/AdminDashboard';
import AdminPastorals from './admin/modules/AdminPastorals';
import AdminNews from './admin/modules/AdminNews';
import AdminGallery from './admin/modules/AdminGallery';
import AdminPages from './admin/modules/AdminPages';
import AdminLogin from './admin/AdminLogin';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('token'));
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user') || 'null'));

  useEffect(() => {
    const handleStorageChange = () => {
      setIsAuthenticated(!!localStorage.getItem('token'));
      setUser(JSON.parse(localStorage.getItem('user') || 'null'));
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const ProtectedRoute = ({ children }) => {
    return isAuthenticated ? children : <Navigate to="/admin/login" />;
  };

  return (
    <BrowserRouter>
      <Routes>
        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLogin onLogin={(user) => {
          setIsAuthenticated(true);
          setUser(user);
        }} />} />

        <Route path="/admin" element={<ProtectedRoute><AdminDashboard user={user} /></ProtectedRoute>} />
        <Route path="/admin/pastorals" element={<ProtectedRoute><AdminPastorals /></ProtectedRoute>} />
        <Route path="/admin/news" element={<ProtectedRoute><AdminNews /></ProtectedRoute>} />
        <Route path="/admin/gallery" element={<ProtectedRoute><AdminGallery /></ProtectedRoute>} />
        <Route path="/admin/pages" element={<ProtectedRoute><AdminPages /></ProtectedRoute>} />

        {/* Public Routes */}
        <Route path="/" element={<><Navbar /><Home /><Footer /></>} />
        <Route path="/pastorais" element={<><Navbar /><Pastorals /><Footer /></>} />
        <Route path="/pastorais/:id" element={<><Navbar /><PastoralDetail /><Footer /></>} />
        <Route path="/galeria" element={<><Navbar /><Gallery /><Footer /></>} />
        <Route path="/historia" element={<><Navbar /><History /><Footer /></>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

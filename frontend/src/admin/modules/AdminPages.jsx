import { useState, useEffect } from 'react';
import { pagesService } from '../../services/api';
import AdminLayout from '../AdminLayout';
import './AdminCrud.css';

export default function AdminPages() {
  const [history, setHistory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    title: 'Nossa História',
    content: ''
  });

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const response = await pagesService.getBySlug('historia');
      setHistory(response.data);
      setFormData(response.data);
    } catch (error) {
      console.error(error);
      // Default if doesn't exist
      setFormData({ title: 'Nossa História', content: '' });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await pagesService.updateBySlug('historia', formData);
      setHistory(formData);
      alert('Página atualizada com sucesso!');
    } catch (error) {
      alert('Erro ao atualizar página');
    }
  };

  return (
    <AdminLayout>
      <div className="crud-container">
        <h2>Gerenciar Páginas Institucionais</h2>

        <div className="crud-form">
          <h3>Nossa História</h3>
          {loading ? (
            <p>Carregando...</p>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Título</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                />
              </div>

              <div className="form-group">
                <label>Conteúdo (Suporta quebras de linha)</label>
                <textarea
                  value={formData.content}
                  onChange={(e) => setFormData({...formData, content: e.target.value})}
                  rows={15}
                  placeholder="Escreva a história da paróquia aqui..."
                ></textarea>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-primary">Salvar</button>
              </div>
            </form>
          )}
        </div>

        <div className="crud-form" style={{ marginTop: '3rem' }}>
          <h3>Observações</h3>
          <ul style={{ color: 'var(--dark-gray)', marginLeft: '1.5rem' }}>
            <li>Todas as alterações são salvas no banco de dados</li>
            <li>Use quebras de linha normalmente no editor de texto</li>
            <li>Você pode copiar e colar do Word ou Google Docs</li>
            <li>As mudanças aparecem imediatamente no site público</li>
          </ul>
        </div>
      </div>
    </AdminLayout>
  );
}

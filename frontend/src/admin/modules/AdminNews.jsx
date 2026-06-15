import { useState, useEffect } from 'react';
import { newsService } from '../../services/api';
import AdminLayout from '../AdminLayout';
import './AdminCrud.css';

export default function AdminNews() {
  const [news, setNews] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    title: '',
    date: new Date().toISOString().split('T')[0],
    image_url: '',
    content: ''
  });

  useEffect(() => {
    loadNews();
  }, []);

  const loadNews = async () => {
    try {
      const response = await newsService.getAll();
      setNews(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await newsService.update(editingId, formData);
      } else {
        await newsService.create(formData);
      }
      setFormData({ title: '', date: new Date().toISOString().split('T')[0], image_url: '', content: '' });
      setEditingId(null);
      loadNews();
    } catch (error) {
      alert('Erro ao salvar notícia');
    }
  };

  const handleEdit = (item) => {
    setFormData(item);
    setEditingId(item.id);
  };

  const handleDelete = async (id) => {
    if (confirm('Deletar esta notícia?')) {
      try {
        await newsService.delete(id);
        loadNews();
      } catch (error) {
        alert('Erro ao deletar');
      }
    }
  };

  return (
    <AdminLayout>
      <div className="crud-container">
        <h2>Gerenciar Notícias</h2>

        <div className="crud-content">
          <div className="crud-form">
            <h3>{editingId ? 'Editar Notícia' : 'Nova Notícia'}</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Título *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Data</label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                  />
                </div>

                <div className="form-group">
                  <label>URL da Imagem</label>
                  <input
                    type="url"
                    value={formData.image_url}
                    onChange={(e) => setFormData({...formData, image_url: e.target.value})}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Conteúdo</label>
                <textarea
                  value={formData.content}
                  onChange={(e) => setFormData({...formData, content: e.target.value})}
                  rows={8}
                ></textarea>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                  {editingId ? 'Atualizar' : 'Criar'}
                </button>
                {editingId && (
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => {
                      setEditingId(null);
                      setFormData({ title: '', date: '', image_url: '', content: '' });
                    }}
                  >
                    Cancelar
                  </button>
                )}
              </div>
            </form>
          </div>

          <div className="crud-list">
            <h3>Notícias Cadastradas</h3>
            {loading ? (
              <p>Carregando...</p>
            ) : news.length === 0 ? (
              <p className="no-data">Nenhuma notícia cadastrada</p>
            ) : (
              <div className="list-table">
                {news.map(item => (
                  <div key={item.id} className="list-item">
                    <div className="item-info">
                      <h4>{item.title}</h4>
                      <p>{new Date(item.date).toLocaleDateString('pt-BR')}</p>
                    </div>
                    <div className="item-actions">
                      <button
                        className="btn btn-sm"
                        onClick={() => handleEdit(item)}
                        style={{ background: 'var(--primary-gold)', color: 'var(--dark-burgundy)' }}
                      >
                        <i className="fas fa-edit"></i>
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(item.id)}
                      >
                        <i className="fas fa-trash"></i>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}

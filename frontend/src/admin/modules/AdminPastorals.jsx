import { useState, useEffect } from 'react';
import { pastoralsService } from '../../services/api';
import AdminLayout from '../AdminLayout';
import './AdminCrud.css';

export default function AdminPastorals() {
  const [pastorals, setPastorals] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    image_url: ''
  });

  useEffect(() => {
    loadPastorals();
  }, []);

  const loadPastorals = async () => {
    try {
      const response = await pastoralsService.getAll();
      setPastorals(response.data);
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
        await pastoralsService.update(editingId, formData);
      } else {
        await pastoralsService.create(formData);
      }
      setFormData({ name: '', description: '', image_url: '' });
      setEditingId(null);
      loadPastorals();
    } catch (error) {
      alert('Erro ao salvar pastoral');
    }
  };

  const handleEdit = (pastoral) => {
    setFormData(pastoral);
    setEditingId(pastoral.id);
  };

  const handleDelete = async (id) => {
    if (confirm('Tem certeza que deseja deletar esta pastoral?')) {
      try {
        await pastoralsService.delete(id);
        loadPastorals();
      } catch (error) {
        alert('Erro ao deletar');
      }
    }
  };

  return (
    <AdminLayout>
      <div className="crud-container">
        <h2>Gerenciar Pastorais</h2>

        <div className="crud-content">
          {/* Form */}
          <div className="crud-form">
            <h3>{editingId ? 'Editar Pastoral' : 'Nova Pastoral'}</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Nome da Pastoral *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required
                />
              </div>

              <div className="form-group">
                <label>Descrição</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  rows={6}
                ></textarea>
              </div>

              <div className="form-group">
                <label>URL da Imagem</label>
                <input
                  type="url"
                  value={formData.image_url}
                  onChange={(e) => setFormData({...formData, image_url: e.target.value})}
                />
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
                      setFormData({ name: '', description: '', image_url: '' });
                    }}
                  >
                    Cancelar
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* List */}
          <div className="crud-list">
            <h3>Pastorais Cadastradas</h3>
            {loading ? (
              <p>Carregando...</p>
            ) : pastorals.length === 0 ? (
              <p className="no-data">Nenhuma pastoral cadastrada ainda</p>
            ) : (
              <div className="list-table">
                {pastorals.map(pastoral => (
                  <div key={pastoral.id} className="list-item">
                    <div className="item-info">
                      <h4>{pastoral.name}</h4>
                      <p>{pastoral.description?.substring(0, 100)}...</p>
                    </div>
                    <div className="item-actions">
                      <button
                        className="btn btn-sm"
                        onClick={() => handleEdit(pastoral)}
                        style={{ background: 'var(--primary-gold)', color: 'var(--dark-burgundy)' }}
                      >
                        <i className="fas fa-edit"></i> Editar
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(pastoral.id)}
                      >
                        <i className="fas fa-trash"></i> Deletar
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

import { useState, useEffect } from 'react';
import { galleryService } from '../../services/api';
import AdminLayout from '../AdminLayout';
import './AdminCrud.css';

const CATEGORIES = [
  'corpus-christi',
  'vigilia-pascal',
  'natal',
  'eventos',
  'retiros',
  'semana-santa',
  'triduo-pascal'
];

export default function AdminGallery() {
  const [albums, setAlbums] = useState([]);
  const [selectedAlbum, setSelectedAlbum] = useState(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    description: ''
  });
  const [imageForm, setImageForm] = useState({
    image_url: '',
    caption: ''
  });

  useEffect(() => {
    loadAlbums();
  }, []);

  const loadAlbums = async () => {
    try {
      const response = await galleryService.getAllAlbums();
      setAlbums(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateAlbum = async (e) => {
    e.preventDefault();
    try {
      await galleryService.createAlbum(formData);
      setFormData({ title: '', category: '', description: '' });
      loadAlbums();
    } catch (error) {
      alert('Erro ao criar álbum');
    }
  };

  const handleAddImage = async (e) => {
    e.preventDefault();
    if (!selectedAlbum) return;
    try {
      await galleryService.addImage(selectedAlbum.id, imageForm);
      setImageForm({ image_url: '', caption: '' });
      loadAlbums();
    } catch (error) {
      alert('Erro ao adicionar imagem');
    }
  };

  const handleDeleteImage = async (imageId) => {
    if (confirm('Deletar esta imagem?')) {
      try {
        await galleryService.deleteImage(imageId);
        loadAlbums();
      } catch (error) {
        alert('Erro ao deletar');
      }
    }
  };

  const handleDeleteAlbum = async (albumId) => {
    if (confirm('Deletar este álbum e todas as imagens?')) {
      try {
        await galleryService.deleteAlbum(albumId);
        setSelectedAlbum(null);
        loadAlbums();
      } catch (error) {
        alert('Erro ao deletar');
      }
    }
  };

  return (
    <AdminLayout>
      <div className="crud-container">
        <h2>Gerenciar Galeria</h2>

        <div className="crud-content">
          {/* Create Album */}
          <div className="crud-form">
            <h3>Criar Álbum</h3>
            <form onSubmit={handleCreateAlbum}>
              <div className="form-group">
                <label>Título *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  required
                />
              </div>

              <div className="form-group">
                <label>Categoria *</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                  required
                >
                  <option value="">Selecione uma categoria</option>
                  {CATEGORIES.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Descrição</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary">Criar Álbum</button>
            </form>
          </div>

          {/* Albums List */}
          <div className="crud-list">
            <h3>Álbuns</h3>
            {loading ? (
              <p>Carregando...</p>
            ) : albums.length === 0 ? (
              <p className="no-data">Nenhum álbum criado</p>
            ) : (
              <div className="list-table">
                {albums.map(album => (
                  <div
                    key={album.id}
                    className={`list-item ${selectedAlbum?.id === album.id ? 'selected' : ''}`}
                    onClick={() => setSelectedAlbum(album)}
                  >
                    <div className="item-info">
                      <h4>{album.title}</h4>
                      <p>{album.category} • {album.images?.length || 0} imagens</p>
                    </div>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteAlbum(album.id);
                      }}
                    >
                      <i className="fas fa-trash"></i>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Add Images to Selected Album */}
        {selectedAlbum && (
          <div className="crud-form" style={{ marginTop: '3rem' }}>
            <h3>Adicionar Imagens - {selectedAlbum.title}</h3>
            <form onSubmit={handleAddImage}>
              <div className="form-group">
                <label>URL da Imagem *</label>
                <input
                  type="url"
                  value={imageForm.image_url}
                  onChange={(e) => setImageForm({...imageForm, image_url: e.target.value})}
                  required
                />
              </div>

              <div className="form-group">
                <label>Legenda</label>
                <input
                  type="text"
                  value={imageForm.caption}
                  onChange={(e) => setImageForm({...imageForm, caption: e.target.value})}
                />
              </div>

              <button type="submit" className="btn btn-primary">Adicionar Imagem</button>
            </form>

            <div style={{ marginTop: '2rem' }}>
              <h4>Imagens do Álbum</h4>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '1rem' }}>
                {selectedAlbum.images?.map(image => (
                  <div key={image.id} style={{ position: 'relative' }}>
                    <img
                      src={image.image_url}
                      alt={image.caption}
                      style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '4px' }}
                    />
                    <button
                      className="btn btn-sm btn-danger"
                      style={{ position: 'absolute', bottom: '5px', right: '5px' }}
                      onClick={() => handleDeleteImage(image.id)}
                    >
                      <i className="fas fa-trash"></i>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}

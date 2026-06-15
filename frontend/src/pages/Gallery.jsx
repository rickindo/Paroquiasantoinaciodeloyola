import { useState, useEffect } from 'react';
import { galleryService } from '../services/api';
import './Gallery.css';

const CATEGORIES = [
  { id: 'all', label: 'Todas as Fotos' },
  { id: 'corpus-christi', label: 'Corpus Christi' },
  { id: 'vigilia-pascal', label: 'Vigília Pascal' },
  { id: 'natal', label: 'Natal' },
  { id: 'eventos', label: 'Eventos' },
  { id: 'retiros', label: 'Retiros' },
  { id: 'semana-santa', label: 'Semana Santa' },
  { id: 'triduo-pascal', label: 'Tríduo Pascal' }
];

export default function Gallery() {
  const [images, setImages] = useState([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const [lightboxImage, setLightboxImage] = useState(null);

  useEffect(() => {
    setLoading(true);
    
    if (activeCategory === 'all') {
      galleryService.getAllAlbums()
        .then(response => {
          const allImages = response.data.flatMap(album => 
            album.images.map(img => ({...img, category: album.category}))
          );
          setImages(allImages);
        })
        .catch(error => console.error(error))
        .finally(() => setLoading(false));
    } else {
      galleryService.getByCategory(activeCategory)
        .then(response => {
          setImages(response.data.images || []);
        })
        .catch(error => console.error(error))
        .finally(() => setLoading(false));
    }
  }, [activeCategory]);

  return (
    <>
      <section className="page-banner">
        <div className="banner-overlay"></div>
        <div className="banner-content">
          <h1>Galeria de Fotos</h1>
          <p>Momentos especiais que marcam nossa comunidade</p>
        </div>
      </section>

      <section className="section-light">
        <div className="container">
          <div className="gallery-filters">
            {CATEGORIES.map(category => (
              <button
                key={category.id}
                className={`filter-btn ${activeCategory === category.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(category.id)}
              >
                {category.label}
              </button>
            ))}
          </div>

          {loading ? (
            <p style={{ textAlign: 'center' }}>Carregando galeria...</p>
          ) : images.length === 0 ? (
            <p style={{ textAlign: 'center', color: 'var(--dark-gray)' }}>Nenhuma foto nesta categoria</p>
          ) : (
            <div className="gallery-grid">
              {images.map(image => (
                <div key={image.id} className="gallery-item">
                  <img src={image.image_url} alt={image.caption} />
                  <div className="gallery-overlay">
                    <button
                      className="gallery-link"
                      onClick={() => setLightboxImage(image.image_url)}
                    >
                      <i className="fas fa-search-plus"></i>
                    </button>
                  </div>
                  {image.caption && <div className="gallery-caption">{image.caption}</div>}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {lightboxImage && (
        <div className="lightbox active">
          <span
            className="lightbox-close"
            onClick={() => setLightboxImage(null)}
          >
            &times;
          </span>
          <img className="lightbox-image" src={lightboxImage} alt="" />
        </div>
      )}
    </>
  );
}

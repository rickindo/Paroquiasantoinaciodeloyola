import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { pastoralsService } from '../services/api';
import './PastoralDetail.css';

export default function PastoralDetail() {
  const { id } = useParams();
  const [pastoral, setPastoral] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    pastoralsService.getById(id)
      .then(response => setPastoral(response.data))
      .catch(error => console.error(error))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="container py-4"><p>Carregando...</p></div>;
  if (!pastoral) return <div className="container py-4"><p>Pastoral não encontrada</p></div>;

  return (
    <>
      <section className="page-banner">
        <div className="banner-overlay"></div>
        <div className="banner-content">
          <h1>{pastoral.name}</h1>
          <p>Conheça os detalhes desta pastoral</p>
        </div>
      </section>

      <section className="section-light">
        <div className="container">
          <div className="pastoral-detail">
            {/* Coordinators */}
            {pastoral.coordinators && pastoral.coordinators.length > 0 && (
              <div className="coordenadores-section">
                <h2>Coordenadores</h2>
                <div className="coordenadores-grid">
                  {pastoral.coordinators.map(coord => (
                    <div key={coord.id} className="coordenador-card">
                      {coord.image_url && (
                        <div className="coordenador-image">
                          <img src={coord.image_url} alt={coord.name} />
                        </div>
                      )}
                      <div className="coordenador-info">
                        <h3>{coord.name}</h3>
                        {coord.role && <p className="coordenador-cargo">{coord.role}</p>}
                        {coord.email && <p style={{ fontSize: '0.9rem' }}>{coord.email}</p>}
                        {coord.phone && <p style={{ fontSize: '0.9rem' }}>{coord.phone}</p>}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="section-divider"></div>
              </div>
            )}

            {/* About Section */}
            <div className="pastoral-about">
              <h2>Sobre a Pastoral</h2>
              <div className="pastoral-description-text">
                {pastoral.description}
              </div>
            </div>

            {/* Back Button */}
            <div className="back-button">
              <a href="/pastorais" className="btn btn-secondary">
                <i className="fas fa-arrow-left"></i> Voltar para Pastorais
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

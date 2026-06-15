import { useState, useEffect } from 'react';
import { pastoralsService } from '../services/api';
import { Link } from 'react-router-dom';
import './Pastorals.css';

export default function Pastorals() {
  const [pastorals, setPastorals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    pastoralsService.getAll()
      .then(response => setPastorals(response.data))
      .catch(error => console.error(error))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <section className="page-banner">
        <div className="banner-overlay"></div>
        <div className="banner-content">
          <h1>Nossas Pastorais</h1>
          <p>Conheça os ministérios e vocações que movem nossa comunidade</p>
        </div>
      </section>

      <section className="section-light">
        <div className="container">
          <div className="intro-text">
            <p>As pastorais são expressões vivas da missão da Igreja em nossa paróquia. Cada uma delas representa um chamado especial para levar o amor de Cristo a diferentes aspectos de nossa comunidade. Convidamos você a conhecer cada uma delas e, se possível, participar ativamente.</p>
          </div>

          {loading ? (
            <p style={{ textAlign: 'center' }}>Carregando pastorais...</p>
          ) : (
            <div className="pastorais-grid">
              {pastorals.map(pastoral => (
                <div key={pastoral.id} className="pastoral-card">
                  <div className="pastoral-image">
                    {pastoral.image_url ? (
                      <img src={pastoral.image_url} alt={pastoral.name} />
                    ) : (
                      <div className="placeholder-image" />
                    )}
                    <div className="pastoral-overlay">
                      <Link to={`/pastorais/${pastoral.id}`} className="btn btn-overlay">
                        Conheça Mais
                      </Link>
                    </div>
                  </div>
                  <div className="pastoral-info">
                    <h3>{pastoral.name}</h3>
                    <p className="pastoral-description">{pastoral.description?.substring(0, 100)}...</p>
                    <div className="pastoral-meta">
                      {pastoral.coordinators?.length > 0 ? (
                        <span className="coordenadores">
                          Coordenadores: <strong>{pastoral.coordinators.map(c => c.name).join(', ')}</strong>
                        </span>
                      ) : (
                        <span className="coordenadores">Coordenadores: <strong>A definir</strong></span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section-dark">
        <div className="container">
          <div className="cta-content">
            <h2>Quer Participar?</h2>
            <p>Cada pastoral busca membros ativos e apaixonados. Entre em contato conosco para conhecer melhor e se juntar à nossa comunidade missionária.</p>
            <a href="#" className="btn btn-primary">Entrar em Contato</a>
          </div>
        </div>
      </section>
    </>
  );
}

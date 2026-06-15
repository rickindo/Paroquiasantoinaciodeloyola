import { useState, useEffect } from 'react';
import { newsService } from '../services/api';
import './Home.css';

export default function Home() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    newsService.getAll()
      .then(response => setNews(response.data.slice(0, 3)))
      .catch(error => console.error(error))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      {/* Hero Banner */}
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h2>Bem-vindo à Nossa Comunidade</h2>
          <p className="hero-subtitle">Somos discípulos de Cristo, vivendo a fé com alegria e amor</p>
          <div className="hero-buttons">
            <a href="#horarios" className="btn btn-primary">Horários de Missa</a>
            <a href="/pastorais" className="btn btn-secondary">Conheça Nossas Pastorais</a>
          </div>
        </div>
      </section>

      {/* Service Times */}
      <section id="horarios" className="section-light">
        <div className="container">
          <h2 className="section-title">Horários de Missa</h2>
          <div className="horarios-grid">
            <div className="horario-card">
              <div className="horario-dia">Domingo</div>
              <div className="horario-times">
                <p>8h00 - Missa Matinal</p>
                <p>10h00 - Missa Principal</p>
                <p>18h00 - Missa Vespertina</p>
              </div>
            </div>
            <div className="horario-card">
              <div className="horario-dia">Segunda a Sexta</div>
              <div className="horario-times">
                <p>7h00 - Missa Matinal</p>
                <p>18h30 - Missa Vespertina</p>
              </div>
            </div>
            <div className="horario-card">
              <div className="horario-dia">Sábado</div>
              <div className="horario-times">
                <p>8h00 - Missa Matinal</p>
                <p>17h00 - Vigília Dominical</p>
              </div>
            </div>
            <div className="horario-card">
              <div className="horario-dia">Confissões</div>
              <div className="horario-times">
                <p>Sábados das 15h às 17h</p>
                <p>Domingos antes das missas</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recent News */}
      <section className="section-dark">
        <div className="container">
          <h2 className="section-title text-white">Últimos Acontecimentos</h2>
          {loading ? (
            <p style={{ textAlign: 'center', color: 'white' }}>Carregando...</p>
          ) : (
            <div className="eventos-grid">
              {news.map(item => (
                <div key={item.id} className="evento-card">
                  {item.image_url && (
                    <div className="evento-image">
                      <img src={item.image_url} alt={item.title} />
                    </div>
                  )}
                  <div className="evento-content">
                    <h3>{item.title}</h3>
                    <p className="evento-data"><i className="fas fa-calendar"></i> {new Date(item.date).toLocaleDateString('pt-BR')}</p>
                    <p className="evento-descricao">{item.content?.substring(0, 150)}...</p>
                    <a href={`#`} className="link-saiba-mais">Clique e saiba mais →</a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

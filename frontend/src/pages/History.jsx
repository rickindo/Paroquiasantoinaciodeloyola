import { useState, useEffect } from 'react';
import { pagesService } from '../services/api';
import './History.css';

export default function History() {
  const [history, setHistory] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    pagesService.getBySlug('historia')
      .then(response => setHistory(response.data))
      .catch(error => {
        console.error(error);
        setHistory({ title: 'Nossa História', content: 'Página em construção. Administradores, editem esta página no painel de controle.' });
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <section className="page-banner">
        <div className="banner-overlay"></div>
        <div className="banner-content">
          <h1>Nossa História</h1>
          <p>A jornada de fé da nossa paróquia</p>
        </div>
      </section>

      <section className="section-light">
        <div className="container">
          {loading ? (
            <p>Carregando...</p>
          ) : history ? (
            <div className="historia-content">
              <h2>{history.title}</h2>
              <div className="historia-text" dangerouslySetInnerHTML={{ __html: history.content?.replace(/\n/g, '<br/>') }} />
            </div>
          ) : (
            <p>Página não encontrada</p>
          )}
        </div>
      </section>
    </>
  );
}

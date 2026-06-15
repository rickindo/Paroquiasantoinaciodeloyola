import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h4>Paróquia Santo Inácio de Loyola</h4>
            <p>Endereço: [Seu Endereço Aqui]</p>
            <p>Telefone: (XX) XXXX-XXXX</p>
            <p>Email: contato@paroquia.com</p>
          </div>
          <div className="footer-section">
            <h4>Links Rápidos</h4>
            <ul>
              <li><a href="/">Página Inicial</a></li>
              <li><a href="/pastorais">Pastorais</a></li>
              <li><a href="/galeria">Galeria</a></li>
              <li><a href="/historia">Nossa História</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Redes Sociais</h4>
            <div className="social-links">
              <a href="#" title="Facebook"><i className="fab fa-facebook"></i></a>
              <a href="#" title="Instagram"><i className="fab fa-instagram"></i></a>
              <a href="#" title="YouTube"><i className="fab fa-youtube"></i></a>
              <a href="#" title="WhatsApp"><i className="fab fa-whatsapp"></i></a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 Paróquia Santo Inácio de Loyola. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}

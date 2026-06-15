# 🏰 Paróquia Santo Inácio de Loyola - Sistema Dinâmico com CMS

**Sistema completo de website + painel administrativo para gerenciar todo conteúdo através de banco de dados SQLite.**

🎯 **Objetivo**: Site 100% dinâmico sem páginas estáticas. Toda alteração é feita pelo painel admin e reflete imediatamente no site público.

## ✨ Principais Recursos

- ✅ **Totalmente Dinâmico** - Sem HTML hardcoded
- ✅ **Painel Admin Completo** - CRUD para Pastorais, Notícias, Galeria, Páginas
- ✅ **Banco de Dados** - SQLite com 8 tabelas relacionadas
- ✅ **Autenticação JWT** - Login seguro para administradores  
- ✅ **Responsivo** - Mobile, tablet, desktop
- ✅ **Upload de Imagens** - Galeria com categorias e lightbox
- ✅ **Pronto para Produção** - Backend + Frontend integrados

## 📦 Arquitetura

```
Site-da-Paroquia/
├── backend/                    # Servidor Node.js + Express + SQLite
│   ├── src/
│   │   ├── server.js          # Entry point
│   │   ├── config/database.js # Inicialização SQLite
│   │   ├── middleware/auth.js # JWT
│   │   ├── routes/
│   │   │   ├── auth.js        # Login/Register
│   │   │   ├── pastorals.js   # CRUD Pastorais
│   │   │   ├── news.js        # CRUD Notícias
│   │   │   ├── gallery.js     # CRUD Galeria
│   │   │   └── pages.js       # CRUD Páginas
│   │   └── uploads/           # Imagens locais
│   ├── package.json
│   ├── .env.example
│   └── database.sqlite        # Auto-criado
│
├── frontend/                   # React 18 + Vite
│   ├── src/
│   │   ├── main.jsx
│   │   ├── App.jsx
│   │   ├── services/api.js    # Axios com interceptor JWT
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── Footer.jsx
│   │   ├── pages/             # Páginas públicas
│   │   │   ├── Home.jsx
│   │   │   ├── Pastorals.jsx
│   │   │   ├── PastoralDetail.jsx
│   │   │   ├── Gallery.jsx
│   │   │   └── History.jsx
│   │   ├── admin/             # Painel admin
│   │   │   ├── AdminLogin.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── AdminLayout.jsx
│   │   │   └── modules/
│   │   │       ├── AdminPastorals.jsx
│   │   │       ├── AdminNews.jsx
│   │   │       ├── AdminGallery.jsx
│   │   │       └── AdminPages.jsx
│   │   └── styles/
│   │       ├── global.css
│   │       └── theme.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── README.md
├── GUIA_RAPIDO.md
└── .gitignore
├── styles.css              # Estilos elegantes e responsivos
├── script.js               # JavaScript para interatividade
└── README.md               # Este arquivo
```

## 🎨 Design e Paleta de Cores

O site utiliza uma paleta de cores litúrgica e elegante:

- **Ouro Primário**: #D4AF37 (acentos sagrados)
- **Vinho/Burgundy Escuro**: #4A0E1B (fundo solene)
- **Azul Escuro**: #1A3A52 (profundidade)
- **Branco**: #FFFFFF (claridade e pureza)
- **Cinzas**: Para textos e fundos secundários

### Características de Design

✨ **Moderno e Elegante**
- Bordas levemente arredondadas
- Sombras suaves e transições fluidas
- Tipografia refinada (serif para títulos, sans-serif para corpo)
- Espaçamento generoso e bem proporcionado

📱 **Totalmente Responsivo**
- Mobile-first approach
- Testes para tablets e desktops
- Menu hamburger em dispositivos pequenos
- Imagens e layouts adaptáveis

🎯 **Interatividade Suave**
- Efeitos hover elegantes
- Animações de fade-in ao scroll
- Lightbox funcional para galeria
- Filtros dinâmicos de fotos

## 📄 Páginas Incluídas

### 1. **Página Inicial (index.html)**
- Banner principal com call-to-action
- Horários de Missa em grid
- Últimos Acontecimentos (3 eventos destacados)
- Avisos Paroquiais importantes
- Footer com informações de contato

### 2. **Pastorais - Visão Geral (pastorais.html)**
- Grid de 8 cards com todas as pastorais
- Informações resumidas de cada pastoral
- Links para páginas individuais
- CTA para participação
- Overlay interativo nos cards

### 3. **Páginas Individuais de Pastorais**
Cada pastoral tem uma página dedicada com:
- Banner personalizado
- Fotos dos coordenadores (com layout elegante)
- Seção "Sobre a Pastoral"
- Propósito da pastoral
- Lista de atividades principais
- Como participar
- Links para outras pastorais relacionadas

**Pastorais Incluídas:**
- Pastoral da Juventude
- Pastoral da Caridade
- Pastoral Litúrgica
- Pastoral de Catequese
- Pastoral da Família
- Pastoral Social
- Pastoral da Saúde
- Pastoral Vocacional

### 4. **Galeria de Fotos (fotos.html)**
- Filtros dinâmicos por categoria
- Grid responsivo de imagens
- Lightbox interativo
- Navegação por teclado (setas + Esc)
- Categorias obrigatórias:
  - Corpus Christi
  - Vigília Pascal
  - Natal
  - Eventos Gerais
  - Retiros
  - Semana Santa
  - Tríduo Pascal

### 5. **História da Paróquia (historia.html)**
Layout estruturado com:
- Introdução elegante (2 colunas: texto + imagem)
- **Linha do Tempo**: Momentos históricos da paróquia
- **Líderes Espirituais**: Cards dos padres que serviram
- **Nossos Valores**: 4 pilares (Fé, Comunidade, Caridade, Missão)
- **Visão para o Futuro**: Projetos e sonhos

Todos os textos e imagens estão como **placeholders** para você preencher com conteúdo próprio.

## 🔧 Funcionalidades JavaScript

### Menu Responsivo
- Hamburger menu automático em telas pequenas
- Fecha ao clicar em um link
- Adaptável conforme o tamanho da tela

### Galeria de Fotos
- Filtros dinâmicos e interativos
- Animação suave ao trocar categoria
- Efeito hover com zoom

### Lightbox
- Abre ao clicar em uma foto
- Navegação com botões ou teclado (← →)
- Fecha com ESC ou ao clicar no fundo
- Navegação cíclica (volta à primeira ao final)

### Scroll Suave
- Links com hash (#) rolam suavemente
- Offset para navbar fixa

### Animações ao Scroll
- Cards aparecem com fade-in ao entrar em viewport
- Efeito visual agradável ao navegar

## 📱 Responsividade

O site foi desenvolvido com **mobile-first approach** e testa bem em:

- **Smartphones**: 320px e acima
- **Tablets**: 768px e acima
- **Desktops**: 1200px e acima

Todos os componentes se adaptam automaticamente com media queries.

## 🚀 Como Usar

### Instalação
1. Copie todos os arquivos para sua pasta do site
2. Certifique-se de que todos os arquivos estão no mesmo diretório:
   - Todos os `.html`
   - `styles.css`
   - `script.js`

### Hospedagem
- Compatível com qualquer servidor web
- Pode ser hospedado em plataformas como Netlify, Vercel, GitHub Pages, etc.
- Não requer backend (apenas HTML, CSS e JavaScript estático)

### Personalização

#### Informações de Contato
Substitua `[Seu Endereço Aqui]`, telefone e email em todos os arquivos (no footer).

#### Fotos
- Substitua `https://via.placeholder.com/...` pelas URLs de suas imagens reais
- Mantenha a mesma estrutura de classe `gallery-item` para manter funcionais os filtros

#### Textos da História
Na página `historia.html`, substitua os placeholders pelos textos reais da sua paróquia.

#### Nomes dos Coordenadores
Adicione nomes, cargos e informações dos coordenadores nas páginas individuais das pastorais.

#### Cores
Se desejar alterar a paleta de cores, modifique as variáveis CSS em `styles.css`:
```css
:root {
    --primary-gold: #D4AF37;
    --dark-burgundy: #4A0E1B;
    --dark-blue: #1A3A52;
    /* ... */
}
```

## 📊 Browser Compatibility

- ✅ Chrome (últimas versões)
- ✅ Firefox (últimas versões)
- ✅ Safari (últimas versões)
- ✅ Edge (últimas versões)
- ✅ Navegadores móveis (iOS Safari, Chrome Mobile)

## 🎓 Tecnologias Utilizadas

- **HTML5**: Semântico e acessível
- **CSS3**: Grid, Flexbox, Media Queries, Animações
- **Vanilla JavaScript**: Sem dependências externas
- **FontAwesome 6.4.0**: Ícones (via CDN)
- **Google Fonts**: Tipografia elegante (via sistema)

## 📝 Notas Importantes

1. **Imagens com Placeholder**: Todas as imagens estão como placeholders. Substitua pelos links das suas fotos reais.

2. **Formulários de Contato**: O site não inclui formulário de contato funcional. Se desejar, considere integrar com serviços como Formspree ou Netlify Forms.

3. **Animações Suaves**: Todas as transições são suaves (0.3s). Você pode ajustar em `styles.css` se desejar mais/menos dinamismo.

4. **Acessibilidade**: O site segue boas práticas de acessibilidade (alt text, semântica HTML, contraste de cores).

## 🔐 Segurança

- Sem dados sensíveis codificados
- Sem conexões a banco de dados
- CSS e JS estão inline quando necessário para performance

## 📞 Suporte

Para dúvidas sobre personalização ou ajustes, consulte as seções comentadas em `styles.css` e `script.js`.

---

**Desenvolvido com ❤️ para a Paróquia Santo Inácio de Loyola**

*Que este site seja um instrumento de evangelização e comunhão para sua paróquia!*

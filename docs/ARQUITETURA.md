# 📦 Estrutura do Projeto Explicada

## Backend (Node.js + Express + SQLite)

### server.js
- Ponto de entrada da aplicação
- Configura middlewares (CORS, JSON parser, static files)
- Monta as rotas
- Inicializa o banco de dados
- Listening na porta 5000

### config/database.js
- Inicializa SQLite e cria tabelas se não existirem
- Define schema com 8 tabelas relacionadas
- Exemplo: `pastorals` ← `coordinators` (FK)

### middleware/auth.js
- Função `verifyToken`: valida JWT nos requests
- Função `generateToken`: cria JWT com 7 dias de expiração
- Usado em rotas que requerem autenticação

### routes/auth.js
- `POST /auth/login` - autentica usuário, retorna token
- `POST /auth/register` - cria novo usuário (admin apenas idealmente)

### routes/pastorals.js
- `GET /pastorals` - lista todas com coordenadores aninhados
- `POST /pastorals` - cria nova (requer auth)
- `PUT /pastorals/:id` - atualiza (requer auth)
- `DELETE /pastorals/:id` - deleta (requer auth)
- Coordenadores: CRUD aninhado em `/pastorals/:id/coordinators`

### routes/news.js
- `GET /news` - lista ordenada por data (DESC)
- CRUD completo (create, read, update, delete)

### routes/gallery.js
- Gerencia álbuns e imagens
- 7 categorias pré-configuradas
- Ordena imagens por `order_index`

### routes/pages.js
- `GET /pages/:slug` - dinâmico por slug (ex: historia, service-times)
- Upsert semântico (atualiza se existe, cria se não)

---

## Frontend (React + Vite + React Router)

### App.jsx
- Define todas as rotas (públicas e protegidas)
- `ProtectedRoute` wrapper para páginas admin
- Passa `Navbar` e `Footer` para rotas públicas

### services/api.js
- Axios instance com interceptor JWT
- Injeta automaticamente token em Authorization header
- 5 service objects (auth, pastorals, news, gallery, pages)

### components/
- **Navbar.jsx**: Menu sticky, responsivo, logout
- **Footer.jsx**: Contato, links rápidos, redes sociais

### pages/ (Públicas)
- **Home.jsx**: Hero, horários, últimas notícias
- **Pastorals.jsx**: Grid de todas as pastorais
- **PastoralDetail.jsx**: Detalhe dinâmico via `:id`
- **Gallery.jsx**: Fotos com filtro por categoria + lightbox
- **History.jsx**: Página dinâmica carregada do banco (slug: historia)

### admin/ (Autenticadas)
- **AdminLogin.jsx**: Form de login, salva token em localStorage
- **AdminDashboard.jsx**: Dashboard com 4 cards dos módulos
- **AdminLayout.jsx**: Layout com sidebar + main (reutilizado)
- **AdminPastorals.jsx**: CRUD de pastorais com tabela
- **AdminNews.jsx**: CRUD de notícias com formulário
- **AdminGallery.jsx**: Gerenciar álbuns e adicionar imagens
- **AdminPages.jsx**: Editar página "Nossa História"

### styles/
- **global.css**: Reset, animações, utilitários
- **theme.css**: CSS variables, tipografia, grids responsivos

---

## Banco de Dados (SQLite)

### Tabelas Principais

1. **users**
   - id, email, password (bcrypt), name, role, created_at

2. **pastorals**
   - id, name, description, image_url, created_at, updated_at

3. **coordinators**
   - id, pastoral_id (FK), name, role, image_url, email, phone

4. **news**
   - id, title, date, image_url, content, created_at, updated_at

5. **gallery_albums**
   - id, title, category, description, created_at, updated_at

6. **gallery_images**
   - id, album_id (FK), image_url, caption, order_index

7. **pages**
   - id, slug (UNIQUE), title, content, updated_at

8. **service_times**
   - id, day, times (JSON), updated_at

---

## Fluxo de Dados

### Criando uma Pastoral (Admin → BD → Público)

1. Admin acessa `/admin/pastorals`
2. Preenche form (nome, descrição, imagem)
3. Clica "Criar"
4. `AdminPastorals.jsx` chama `pastoralsService.create(data)`
5. Axios interceptor injeta JWT
6. Backend valida token e insere em database
7. Backend retorna pastoral criada
8. Frontend recarrega lista
9. Usuário público acessa `/pastorais`
10. `Pastorals.jsx` chama `pastoralsService.getAll()`
11. Backend retorna todas as pastorais (com coordenadores)
12. React renderiza grid de cards

---

## Autenticação & Segurança

### Login Flow
1. Admin entra em `/admin/login`
2. Submete email + senha
3. Backend valida e compara com bcrypt
4. Gera JWT com `id`, `email`, `role`, exp (+7 dias)
5. Frontend salva token em `localStorage`
6. Axios interceptor injeta em cada request

### Token Expiração
- 7 dias no JWT
- Frontend não consegue fazer requests após expiração
- Admin precisa fazer login novamente

### Proteção de Rotas
- `ProtectedRoute` component checa `localStorage.getItem('token')`
- Redireciona para `/admin/login` se não autenticado

---

## API Response Examples

### Login Success
```json
{
  "token": "eyJhbGc...",
  "user": {
    "id": 1,
    "email": "admin@paroquia.com",
    "name": "Administrador",
    "role": "admin"
  }
}
```

### Get Pastorals with Coordinators
```json
[
  {
    "id": 1,
    "name": "Pastoral da Juventude",
    "description": "...",
    "image_url": "https://...",
    "coordinators": [
      { "id": 1, "name": "João Silva", "role": "Coordenador", "email": "joao@..." }
    ]
  }
]
```

---

## Personalização Comum

### Alterar Cores
`frontend/src/styles/theme.css` - modifique `:root` variables

### Adicionar Nova Pastoral
1. Admin → `/admin/pastorals`
2. Preenche form e clica "Criar"
3. Pronto! Aparece em `/pastorais` automaticamente

### Customizar Home
`frontend/src/pages/Home.jsx` - altere hardcoded content (horários, seções)

### Adicionar Nova Página Dinâmica
1. Backend: adicione rota GET/PUT em `routes/pages.js`
2. Frontend: crie componente e rota em `App.jsx`
3. Admin: edite em `AdminPages.jsx`

---

## Deployment

### Frontend (Vercel / Netlify)
1. `npm run build` gera `dist/`
2. Faça deploy de `dist/`
3. Configure `VITE_API_URL` apontando para backend em produção

### Backend (Railway / Render / Heroku)
1. Envie código para Git
2. Configure variáveis de ambiente
3. Deploy automático
4. Banco SQLite persiste (ou use outro DB)

---

## Troubleshooting

### CORS Error
- Backend em `:5000`?
- Frontend em `:3000`?
- `.env` correto?

### Token Expired
- Logout e login novamente
- Limpe `localStorage` se persistir

### DB Locked
- Reinicie backend
- Delete `database.sqlite` se persistir

### Imagens não carregam
- Use URLs públicas (não localhost)
- Considere Cloudinary ou S3

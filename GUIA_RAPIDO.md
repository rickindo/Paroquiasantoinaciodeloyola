# 🚀 Guia Rápido de Início

## ⚡ 5 minutos para colocar tudo rodando

### 1️⃣ Instale as dependências

```bash
# Terminal 1 - Backend
cd backend
npm install

# Terminal 2 - Frontend (abrir novo terminal)
cd frontend
npm install
```

### 2️⃣ Crie os arquivos .env

**backend/.env:**
```env
NODE_ENV=development
PORT=5000
JWT_SECRET=sua_chave_secreta_aqui
DATABASE_PATH=./database.sqlite
CORS_ORIGIN=http://localhost:3000
```

**frontend/.env:**
```env
VITE_API_URL=http://localhost:5000/api
```

### 3️⃣ Inicie os servidores

```bash
# Terminal 1
cd backend
npm run dev

# Terminal 2
cd frontend
npm run dev
```

### 4️⃣ Acesse o site

- **Site Público**: http://localhost:3000
- **Painel Admin**: http://localhost:3000/admin/login

### 🔑 Credenciais Demo

- Email: `admin@paroquia.com`
- Senha: `admin123`

## 📋 O que vem pronto?

### Backend
✅ Autenticação com JWT
✅ Banco SQLite com 8 tabelas
✅ 5 módulos de API (auth, pastorals, news, gallery, pages)
✅ Upload de imagens
✅ CORS habilitado

### Frontend
✅ 5 páginas públicas (Home, Pastorals, Galeria, História)
✅ Painel admin completo (4 módulos)
✅ Responsivo (mobile/tablet/desktop)
✅ Design system profissional
✅ Autenticação JWT

## 🎯 Próximos passos

1. **Personalize os dados**
   - Edite informações da paróquia em `frontend/src/pages/Home.jsx`
   - Altere cores em `frontend/src/styles/theme.css`
   - Atualize endereço/telefone em `frontend/src/components/Footer.jsx`

2. **Adicione conteúdo**
   - Acesse `/admin/login`
   - Crie pastorais, notícias, fotos
   - Edite "Nossa História" e horários

3. **Deploy**
   - Build frontend: `cd frontend && npm run build`
   - Deploy do `dist/` no Vercel, Netlify, etc
   - Deploy do backend no Railway, Render, Heroku, etc

## 📞 Precisa de ajuda?

- Verifique se backend está rodando em :5000
- Verifique se frontend está rodando em :3000
- Limpe cache do navegador (Ctrl+Shift+Delete)
- Reinicie os servidores

# 🚀 Quick Start - 5 minutos para começar

## 1. Instale as Dependências

```bash
# Backend
cd backend
npm install

# Frontend (novo terminal)
cd frontend
npm install
```

## 2. Configure o Ambiente

### backend/.env
```env
NODE_ENV=development
PORT=5000
JWT_SECRET=sua_chave_secreta_aqui_minimo_32_caracteres
DATABASE_PATH=./database.sqlite
CORS_ORIGIN=http://localhost:3000
```

### frontend/.env
```env
VITE_API_URL=http://localhost:5000/api
```

## 3. Inicie os Servidores

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

## 4. Acesse

- **Site Público**: http://localhost:3000
- **Admin Panel**: http://localhost:3000/admin/login
- **Credenciais**: admin@paroquia.com / admin123

## 📚 Documentação Completa

Ver [README.md](../README.md) para documentação completa do sistema.

## 🎯 Próximos Passos

1. Faça login no painel admin
2. Crie pastorais, notícias e atualize a galeria
3. Customize cores em `frontend/src/styles/theme.css`
4. Atualize informações de contato no Footer

## 💡 Dicas

- Backend cria banco de dados automaticamente na primeira vez
- Imagens podem ser URLs externas ou locais
- JWT token expira em 7 dias
- Use `npm run build` no frontend para produção

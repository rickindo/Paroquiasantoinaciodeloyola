# 🔒 Guia de Segurança & Deployment

## Segurança

### JWT Secret
- Mínimo 32 caracteres
- Use string aleatória forte
- **Nunca** coloque em git
- Regenere se comprometido

```bash
# Gerar secret aleatório
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### Senha do Admin
- Mínimo 8 caracteres
- Recomendado: 12+ com maiúscula, números, símbolos
- Armazenada com bcryptjs (10 salt rounds)
- Nunca log ou expose

### CORS Configuration
- Customize `CORS_ORIGIN` por ambiente
- Produção: apenas domínio do frontend
- Desenvolvimento: `http://localhost:3000`

### SQL Injection Prevention
- Usar parameterized queries (sqlite3 já faz)
- Nunca concatenar SQL strings
- Validar e sanitizar input

### XSS Prevention
- React escapa por padrão
- Use `dangerouslySetInnerHTML` com cuidado (História)
- Sanitize user input com bibliotecas

---

## Environment Variables

### Backend (.env)
```env
NODE_ENV=production
PORT=5000
JWT_SECRET=sua_chave_super_segura_aqui_32_char_min
DATABASE_PATH=/var/data/database.sqlite
CORS_ORIGIN=https://seu-dominio.com
LOG_LEVEL=info
```

### Frontend (.env.production)
```env
VITE_API_URL=https://api.seu-dominio.com/api
```

---

## Deploy Checklist

- [ ] `.env` configurado (não comitar)
- [ ] `npm run build` testado localmente
- [ ] Database migrado/seeded
- [ ] CORS_ORIGIN correto
- [ ] JWT_SECRET regenerado
- [ ] SSL/HTTPS habilitado
- [ ] Backups configurados
- [ ] Logs habilitados
- [ ] Monitoramento ativo
- [ ] CDN para imagens (opcional)

---

## Opções de Hosting

### Frontend (Estático)

**Vercel** (Recomendado)
```bash
npm install -g vercel
vercel deploy
```
- Deploy automático ao git push
- Variáveis de ambiente via dashboard
- Certificado SSL grátis

**Netlify**
- Criar conta
- Connect repositório GitHub
- Build settings: `npm run build`, output: `dist`

**GitHub Pages**
- Se repositório público
- Configure base URL se não é root

### Backend (Node.js)

**Railway**
- Conecte repositório GitHub
- Auto-deploys ao push
- Ambiente variáveis via dashboard
- SQLite ou PostgreSQL

**Render.com**
- Plano free com hibernação
- Build command: `npm install`
- Start command: `node src/server.js`

**Heroku**
- Crie Procfile: `web: node src/server.js`
- Envie via git
- `heroku config:set JWT_SECRET=...`

---

## Backup & Recovery

### SQLite Database
```bash
# Backup manual
cp database.sqlite database.sqlite.backup

# Backup automático diariamente
(crontab -l; echo "0 2 * * * cp /path/to/database.sqlite /backups/db-$(date +\%Y\%m\%d).sqlite") | crontab -
```

### Imagens
- Armazene em bucket externo (S3, Cloudinary)
- URL apontando para storage
- Backup automático do storage

---

## Monitoramento

### Logs
```bash
# Ver logs em tempo real
tail -f ~/nohup.out

# Com npm
npm install -g pm2
pm2 start src/server.js
pm2 logs
```

### Alertas
- Configurar uptime monitoring (Uptime Robot, Better Uptime)
- Email alerts para erros críticos
- Monitor de banco de dados

---

## Performance

### Otimizações
- Compressão GZIP habilitada
- Cache de imagens (cache-control headers)
- CDN para assets estáticos
- Lazy loading de imagens
- Database indexing em campos frequentes

### Rate Limiting (Adicionar ao Backend)
```javascript
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100 // limite 100 requests por 15 min
});

app.use('/api/auth/login', limiter);
```

---

## Scaling

Se crescer muito:
- Migrate SQLite → PostgreSQL
- Adicione cache (Redis)
- Implemente CDN
- Divida em microserviços
- Use load balancer

---

## Disaster Recovery

### Cenários & Soluções

**Servidor caiu**
- Backup do código em git
- Restaurar DB do último backup
- Redeploy automático

**Banco de dados corrompido**
- Restaurar do backup mais recente
- Perder dados desde último backup
- Implementar snapshots horários

**Ataque/Hack**
- Resetar JWT_SECRET imediatamente
- Resetar todas as senhas
- Auditar logs
- Deletar dados suspeitos

---

## Compliance

### LGPD (Lei Geral de Proteção de Dados)
- Política de Privacidade publicada
- Consent para cookies
- Direito ao esquecimento (poder deletar dados)
- Notificação em caso de breach

### Acessibilidade
- WCAG 2.1 AA compliance
- Alt text em imagens
- Contraste adequado
- Navegação por teclado

---

## Manutenção Regular

- [ ] Atualizar dependencies (mensalmente)
- [ ] Revisar logs de erro
- [ ] Teste de backup/restore
- [ ] Security audit
- [ ] Performance review
- [ ] Planejar updates

```bash
# Atualizar packages
npm outdated
npm update
npm audit fix
```

# Backend - Pawfect Pet Care

## Fase 3 - IMPLEMENTADA ✅

Backend completo implementado conforme especificação da IMPLEMENTAÇÃO.md

### Estrutura Criada

```
backend/
├── src/
│   ├── app.ts                          # Aplicação Express principal
│   ├── controllers/
│   │   ├── authController.ts           # Login, registro, perfil
│   │   ├── cartController.ts           # Carrinho de compras
│   │   └── favoritesController.ts      # Favoritos
│   ├── middlewares/
│   │   ├── authMiddleware.ts           # Autenticação JWT
│   │   └── errorHandler.ts             # Tratamento de erros
│   ├── routes/
│   │   ├── auth.routes.ts              # Rotas de autenticação
│   │   ├── cart.routes.ts              # Rotas de carrinho
│   │   ├── favorites.routes.ts         # Rotas de favoritos
│   │   ├── products.routes.ts          # Proxy para Strapi
│   │   ├── categories.routes.ts        # Proxy para Strapi
│   │   ├── banners.routes.ts           # Proxy para Strapi
│   │   └── showcases.routes.ts         # Proxy para Strapi
│   └── services/
│       └── strapiService.ts            # Integração com Strapi
├── prisma/
│   └── schema.prisma                   # Schema do banco (SQLite)
└── .env                                # Variáveis de ambiente
```

### Funcionalidades Implementadas

#### 1. Autenticação (JWT)
- ✅ POST `/api/auth/register` - Criar nova conta
- ✅ POST `/api/auth/login` - Login (retorna token JWT)
- ✅ GET `/api/auth/me` - Dados do usuário (protegido)
- ✅ PUT `/api/auth/profile` - Atualizar perfil (protegido)

#### 2. Carrinho de Compras
- ✅ GET `/api/cart` - Listar itens (protegido)
- ✅ POST `/api/cart/items` - Adicionar item (protegido)
- ✅ PUT `/api/cart/items/:id` - Atualizar quantidade (protegido)
- ✅ DELETE `/api/cart/items/:id` - Remover item (protegido)
- ✅ DELETE `/api/cart/clear` - Limpar carrinho (protegido)

#### 3. Favoritos
- ✅ GET `/api/favorites` - Listar favoritos (protegido)
- ✅ POST `/api/favorites` - Adicionar favorito (protegido)
- ✅ DELETE `/api/favorites/:productId` - Remover favorito (protegido)

#### 4. Integração com Strapi (Proxy)
- ✅ GET `/api/products` - Listar produtos
- ✅ GET `/api/products/:slug` - Buscar produto por slug
- ✅ GET `/api/categories` - Listar categorias
- ✅ GET `/api/banners` - Listar banners
- ✅ GET `/api/showcases/:identifier` - Buscar vitrine

### Tecnologias Utilizadas

- **Express.js** - Framework web
- **TypeScript** - Linguagem
- **Prisma** - ORM
- **SQLite** - Banco de dados (desenvolvimento)
- **JWT** - Autenticação
- **bcrypt** - Hash de senhas
- **axios** - Cliente HTTP para Strapi
- **helmet** - Segurança HTTP
- **cors** - Cross-Origin Resource Sharing

### Banco de Dados

**Modelos:**
- `User` - Usuários do sistema
- `Cart` - Carrinho (1:1 com User)
- `CartItem` - Itens do carrinho
- `Favorite` - Produtos favoritos

**Nota:** IDs de produtos são armazenados como strings e referem-se ao Strapi.

### Como Executar

#### Desenvolvimento
```bash
cd backend
npm install
npx prisma generate
npx prisma migrate dev
npm run dev
```

#### Produção
```bash
npm run build
npm start
```

### Variáveis de Ambiente (.env)

```env
PORT=3001
NODE_ENV=development
DATABASE_URL="file:./dev.db"
JWT_SECRET=dev_secret_key_change_in_production_12345678
STRAPI_URL=http://localhost:1337
FRONTEND_URL=http://localhost:3000
```

### Health Check

```bash
curl http://localhost:3001/health
```

Resposta:
```json
{
  "status": "ok",
  "timestamp": "2025-11-23T16:00:00.000Z",
  "environment": "development"
}
```

### Segurança Implementada

- ✅ JWT com expiração de 24h
- ✅ Senhas hasheadas com bcrypt (10 rounds)
- ✅ Validação de email e senha
- ✅ Helmet.js para headers de segurança
- ✅ CORS configurado
- ✅ Error handling centralizado
- ✅ Proteção de rotas sensíveis

### Próximos Passos (Fase 4)

- Conectar front-end com este backend
- Implementar state management no front-end
- Adaptar identidade visual Pawfect
- Testar integração completa

### Status

**Fase 3: ✅ COMPLETA**

Todos os controllers, routes, services e middlewares foram implementados conforme especificação.

---

**Data:** 2025-11-23
**Versão:** 1.0.0

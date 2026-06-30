# Bolao Copa do Mundo - API (Back-end)

API REST do sistema de bolao da Copa do Mundo.

**Repositorio do front-end (separado):** substitua pelo link do seu repo `bolao-copa-frontend`.

## Stack

- NestJS + TypeScript
- Prisma ORM + PostgreSQL
- JWT (`@nestjs/jwt` + Passport)
- Swagger (`/api/docs`)
- class-validator + bcrypt

## Pre-requisitos

- Node.js 18+ (recomendado 20+)
- PostgreSQL 14+ (ou Docker)

## Instalacao

```bash
npm install
cp .env.example .env
# Edite DATABASE_URL e JWT_SECRET no .env
```

### Banco de dados

Opcao A - Docker:

```bash
docker compose up -d
```

Opcao B - PostgreSQL local:

```sql
CREATE DATABASE bolao_copa;
```

### Migrations e seed

```bash
npx prisma generate
npx prisma migrate deploy
npm run prisma:seed
```

## Execucao

```bash
npm run start:dev
```

- API: http://localhost:3000
- Swagger: http://localhost:3000/api/docs

## Usuarios de teste (seed)

| Perfil | Email | Senha |
|--------|-------|-------|
| ADMIN | admin@bolao.com | admin123 |
| APOSTADOR | leonardo@hotmail.com | 123456 |

## Organizacao

### Schema (`prisma/schema.prisma`)
- `TipoCampanha`, `Campanha`, `CampanhaOpcao`, `Usuario`, `MeioPagamento`, `Aposta`
- Indices unicos: `codigo_campanha`, `cpf`, `email`, `(campanha_id, descricao)`
- Indice parcial para maximo 1 resultado final por campanha

### Modulos (`src/`)
- `auth` - login, registro, JWT
- `usuarios` - CRUD e perfil (`GET /usuarios/me`)
- `tipos-campanha`, `meios-pagamento` - cadastros de apoio
- `campanhas` - CRUD com regras de datas e status
- `campanha-opcoes` - opcoes e resultado final
- `apostas` - criacao com validacoes de negocio

### Padrao de resposta

```json
{ "success": true, "message": "...", "data": {} }
```

## Testes de API

Colecao Postman em `docs/bolao-copa.postman_collection.json`.

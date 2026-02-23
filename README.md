# 📦 Industry Stock Control

Sistema completo para controle de estoque industrial, permitindo o gerenciamento de produtos e matérias-primas com sugestões de produção baseadas na disponibilidade do estoque e otimização de lucro.

## 🎯 Sobre o Projeto

Este projeto foi desenvolvido como parte de um teste prático para vaga de emprego, atendendo aos seguintes requisitos:

- ✅ Backend em Java com Quarkus
- ✅ Frontend em Vue.js (Composition API)
- ✅ Banco de dados relacional (H2)
- ✅ CRUDs completos de Produtos e Matérias-Primas
- ✅ Funcionalidade de associação de materiais aos produtos
- ✅ Algoritmo de otimização de produção para maximizar lucro
- ✅ Testes unitários no backend e frontend
- ✅ Código limpo e bem estruturado

# 🚀 Tecnologias

## Backend

- Java 17
- Quarkus 3.31.2
- Hibernate ORM + Panache
- H2 Database (em memória)
- Flyway (migrações)
- JAX-RS (REST API)
- JUnit 5 + RestAssured

## Frontend

- Vue.js 3.5 (Composition API)
- Vite 7.2
- Vue Router 4.5
- Axios 1.7
- Vitest (testes unitários)

# 🧠 Arquitetura

O projeto está dividido em duas aplicações:

- **backend** → API REST Quarkus
- **frontend-vue** → Interface Vue.js

O frontend consome os endpoints expostos pelo backend.

# ⚙️ Como rodar o projeto

## 🔵 Backend

```bash
cd backend

# Executar em modo dev (porta 8080)
./mvnw quarkus:dev
```

API disponível em: `http://localhost:8080`

**Nota:** O banco H2 é criado automaticamente em memória. Não precisa instalar nada!

## 🟣 Frontend Vue.js (Principal)

```bash
cd frontend-vue

# Instalar dependências
npm install

# Executar em modo dev (porta 5174)
npm run dev
```

Aplicação disponível em: `http://localhost:5174`

## � Variáveis de ambiente

### Backend
O backend usa H2 (banco em memória) - não requer configuração adicional.

### Frontend
Crie um arquivo `.env` na pasta `frontend-vue`:

```bash
cp .env.example .env
```

Conteúdo do `.env`:
```
VITE_API_URL=http://localhost:8080
```

## 🧪 Testes

### Backend
```bash
cd backend
./mvnw test
```

### Frontend Vue.js
```bash
cd frontend-vue

# Testes unitários
npm run test

# Testes com UI
npm run test:ui

# Cobertura
npm run coverage
```
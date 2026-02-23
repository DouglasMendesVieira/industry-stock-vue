# Frontend Vue.js + Vite

Sistema de controle de estoque industrial desenvolvido com Vue.js 3 e Composition API.

## 🚀 Tecnologias

- **Vue.js 3.5** - Framework progressivo
- **Vue Router 4.5** - Roteamento SPA
- **Vite 7.2** - Build tool e dev server
- **Axios 1.7** - Cliente HTTP
- **Vitest 4.0** - Framework de testes

## 📦 Instalação

```bash
# Instalar dependências
npm install

# Copiar arquivo de ambiente
cp .env.example .env
```

## 🔧 Configuração

Edite o arquivo `.env` com a URL da API:

```
VITE_API_URL=http://localhost:8080
```

## 🏃 Executar

```bash
# Servidor de desenvolvimento (porta 5174)
npm run dev

# Build para produção
npm run build

# Preview do build de produção
npm run preview
```

## 🧪 Testes

```bash
# Executar testes unitários
npm run test

# Executar testes com UI
npm run test:ui

# Relatório de cobertura
npm run coverage
```

## 📁 Estrutura do Projeto

```
src/
├── api/            # Configuração Axios
├── components/     # Componentes reutilizáveis
├── router/         # Configuração de rotas
├── services/       # Serviços de API
├── stores/         # Gerenciamento de estado
├── utils/          # Funções utilitárias
├── views/          # Páginas/Views
├── App.vue         # Componente raiz
├── main.js         # Entry point
└── style.css       # Estilos globais
```

## 🎯 Funcionalidades

- ✅ CRUD de Produtos
- ✅ CRUD de Matérias-Primas
- ✅ Associação de Materiais aos Produtos
- ✅ Sugestão de Produção com Otimização de Lucro
- ✅ Sistema de Notificações (Toast)
- ✅ Modais de Confirmação
- ✅ Loading States

## 🎨 Padrões de Código

- **Composition API** com `<script setup>`
- **Componentes SFC** (Single File Components)
- **Reactive State** com `ref()` e `reactive()`
- **Lifecycle Hooks** (`onMounted`, `watch`)
- **Scoped Styles** para encapsulamento CSS

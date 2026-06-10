# Refashion Match Web

Plataforma web para moda circular que conecta consumidores, designers e costureiras através de um sistema inteligente de matching, promovendo reutilização de roupas, sustentabilidade e geração de renda.

---

## Sobre o Projeto

O Refashion Match nasceu como evolução do projeto acadêmico **ReUse**, desenvolvido durante o programa Startup One da FIAP.

A plataforma tem como objetivo reduzir o descarte têxtil, incentivando a economia circular por meio da conexão entre pessoas interessadas em reaproveitar peças de roupas e profissionais especializados em customização.

---

## Principais Funcionalidades

### Autenticação

* Login com JWT
* Cadastro de usuários
* Controle de sessão
* Proteção de rotas

### Perfis

* Consumidor (Consumer)
* Designer
* Costureira (Seamstress)
* Administrador

### Matching

* Sistema de swipe
* Curtir ou descartar oportunidades
* Criação automática de matches
* Associação automática de conversas

### Chat

* Conversas privadas
* Envio de mensagens
* Histórico persistente
* Recuperação de mensagens

### Administração

* Gestão de usuários
* Gestão de produtos
* Gestão de matches
* Gestão de conversas

---

## Arquitetura

Monorepo baseado em PNPM Workspaces.

```text
Refashion_Match_Web
│
├── apps
│   ├── api
│   └── web
│
├── packages
│   ├── database
│   ├── shared
│   └── config
│
└── docker-compose.yml
```

---

## Stack Tecnológica

### Frontend

* Next.js 15
* React 19
* TypeScript
* Zustand
* Axios
* Tailwind CSS

### Backend

* NestJS
* Prisma ORM
* PostgreSQL
* JWT Authentication
* Bcrypt

### Banco de Dados

* PostgreSQL

### DevOps

* Docker
* Docker Compose
* PNPM Workspaces

---

## Fluxo de Usuário

```text
Cadastro
    ↓
Login
    ↓
Explorar Peças
    ↓
Swipe
    ↓
Match
    ↓
Conversa
    ↓
Negociação
    ↓
Customização/Reaproveitamento
```

---

## Instalação

### Clonar Repositório

```bash
git clone https://github.com/SEU-USUARIO/Refashion_Match_Web.git

cd Refashion_Match_Web
```

### Instalar Dependências

```bash
pnpm install
```

### Configurar Variáveis de Ambiente

Criar arquivos:

```bash
apps/api/.env
apps/web/.env.local
```

Exemplo:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/refashion_match"

JWT_SECRET="super-secret-key"
```

---

## Executando Banco de Dados

```bash
docker-compose up -d
```

---

## Executando Migrações

```bash
pnpm prisma migrate dev
```

---

## Executando Seed

```bash
pnpm prisma db seed
```

O seed cria:

* 6 usuários
* 10 produtos
* 8 swipes
* 2 conversas
* 15 mensagens
* 3 notificações

---

## Executando Projeto

### Backend

```bash
pnpm --filter api start:dev
```

### Frontend

```bash
pnpm --filter web dev
```

---

## Usuários de Demonstração

```text
Administrador
admin@refashion.com

Consumidor
clara@refashion.com

Designer
joana@refashion.com

Costureira
paula@refashion.com
```

---

## Tecnologias Implementadas no MVP

### Concluído

* Autenticação JWT
* Cadastro/Login
* Seed de demonstração
* Sistema de Matches
* Conversas
* Chat persistente
* Proteção de rotas
* Zustand Auth Store
* Axios Interceptors

### Próximas Evoluções

* Upload de imagens
* IA para sugestões de customização
* Sistema de avaliações
* Notificações em tempo real
* Dashboard administrativo avançado

---

## Objetivo Social

O Refashion Match busca promover:

* Consumo consciente
* Redução do desperdício têxtil
* Economia circular
* Geração de renda para profissionais da moda
* Sustentabilidade ambiental

---

## Equipe

Projeto desenvolvido no programa Startup One – FIAP.

Refashion Match

"Conectando pessoas para dar uma nova vida às roupas."

# RGW Service

Uma aplicação NestJS implementando **Clean Architecture** combinada com **Arquitetura Hexagonal** e princípios de **Domain Driven Design (DDD)**.

## 🏗️ Arquitetura

Este projeto segue uma estrutura hierárquica baseada em features, onde cada feature pode conter subfeatures:

```
src/
├── features/                    # Features de negócio
│   ├── auth/                   # Feature de autenticação
│   │   ├── login/              # Subfeature de login
│   │   ├── refresh-token/      # Subfeature de refresh token
│   │   └── common/             # Compartilhado entre subfeatures
└── shared/                     # Recursos globalmente compartilhados
    ├── domain/
    ├── errors/
    ├── validators/
    ├── infra/
    └── repository/
```

## 🚀 Configuração e Execução

### Pré-requisitos

- Node.js 18+
- Docker e Docker Compose
- npm

### Configuração Inicial

1. **Clone o repositório e instale as dependências:**
```bash
npm install
```

2. **Configure as variáveis de ambiente:**
```bash
cp env.example .env
```

3. **Execute o setup automático (Docker + Database):**
```bash
npm run setup
```

### Comandos Disponíveis

#### Desenvolvimento
```bash
npm run start:dev      # Inicia a aplicação em modo desenvolvimento
npm run start:debug    # Inicia com debug habilitado
npm run build          # Gera build de produção
npm run start:prod     # Executa build de produção
```

#### Database
```bash
npm run docker:up      # Inicia PostgreSQL com Docker
npm run docker:down    # Para o PostgreSQL
npm run db:push        # Aplica mudanças do schema no banco
npm run db:generate    # Gera o cliente Prisma
npm run db:studio      # Abre Prisma Studio
```

#### Qualidade de Código
```bash
npm run lint           # Executa ESLint
npm run format         # Formata código com Prettier
npm run test           # Executa testes unitários
npm run test:e2e       # Executa testes end-to-end
```

## 📡 API Endpoints

### Autenticação

#### POST /auth/login
Realiza login do usuário.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### POST /auth/refresh
Renova tokens usando refresh token.

**Request:**
```json
{
  "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response:**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### GET /auth/profile
Retorna informações do perfil do usuário autenticado.

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response:**
```json
{
  "id": "user-id",
  "email": "user@example.com",
  "message": "Profile retrieved successfully"
}
```

#### GET /auth/me
Retorna dados básicos do usuário autenticado.

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response:**
```json
{
  "id": "user-id",
  "email": "user@example.com"
}
```

## 🔧 Tecnologias Utilizadas

- **NestJS** - Framework Node.js
- **TypeScript** - Linguagem de programação
- **Prisma** - ORM e Database toolkit
- **PostgreSQL** - Banco de dados
- **JWT** - Autenticação via tokens
- **bcrypt** - Hash de senhas
- **Zod** - Validação de schemas
- **Docker** - Containerização

## 🏛️ Princípios Arquiteturais

### Clean Architecture
- **Domain Layer**: Entidades, interfaces e regras de negócio
- **Data Layer**: DTOs, schemas de validação
- **Presentation Layer**: Controllers e decorators

### Arquitetura Hexagonal
- **Ports**: Interfaces que definem contratos
- **Adapters**: Implementações concretas das interfaces

### Domain Driven Design
- **Entities**: Objetos com identidade única
- **Use Cases**: Casos de uso específicos
- **Repositories**: Abstração de persistência

### Dependency Injection
Todas as dependências são injetadas via interfaces, garantindo baixo acoplamento e alta testabilidade.

## 🔒 Sistema de Autenticação e Autorização

### JWT Guard
O projeto implementa um sistema robusto de autenticação JWT:

- **JwtAuthGuard**: Guard que valida tokens JWT automaticamente
- **@Auth()**: Decorator para proteger endpoints
- **@CurrentUser()**: Decorator para extrair dados do usuário autenticado
- **Tratamento de erros específicos**: TokenExpiredError, TokenInvalidError

**Exemplo de uso:**
```typescript
@Get('protected-route')
@Auth()
async protectedRoute(@CurrentUser() user: UserPayload) {
  return { message: `Hello ${user.email}!` };
}
```

## 🔒 Sistema de Tratamento de Erros

O projeto implementa um sistema robusto de tratamento de erros:

- **ApplicationError**: Erro base da aplicação
- **ValidationError**: Erros de validação com detalhes específicos
- **Exception Filters**: Interceptam e formatam erros
- **ErrorDispatcher**: Padroniza respostas de erro
- **Erros JWT específicos**: TokenExpiredError, TokenInvalidError

## 🧪 Testes

Para executar os testes:

```bash
npm run test           # Testes unitários
npm run test:watch     # Testes em modo watch
npm run test:cov       # Testes com coverage
npm run test:e2e       # Testes end-to-end
```

## 📝 Variáveis de Ambiente

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/rgw_service?schema=public"
JWT_SECRET="your-super-secret-jwt-key-change-in-production"
JWT_EXPIRES_IN="1d"
JWT_REFRESH_EXPIRES_IN="7d"
```

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está licenciado sob a licença UNLICENSED.
# 🚀 NestJS Microservice Template

[![Node.js CI](https://github.com/username/service-a/actions/workflows/ci.yml/badge.svg)](https://github.com/username/service-a/actions/workflows/ci.yml)
[![codecov](https://codecov.io/gh/username/service-a/branch/main/graph/badge.svg)](https://codecov.io/gh/username/service-a)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=flat&logo=nestjs&logoColor=white)](https://nestjs.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=flat&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat&logo=docker&logoColor=white)](https://www.docker.com/)

> A production-ready, scalable microservice built with NestJS, TypeScript, and PostgreSQL. Features comprehensive authentication, third-party API integrations, and enterprise-grade architecture patterns.

## ⭐ Features

- 🏗️ **Modern Architecture** - Built with NestJS framework and TypeScript
- 🗄️ **Database Integration** - PostgreSQL with TypeORM, migrations, and seeding  
- 🔐 **Authentication & Authorization** - JWT-based auth with role-based access control
- 🌐 **Third-Party APIs** - Payment gateways, external APIs, and notification services
- 📚 **API Documentation** - Auto-generated Swagger/OpenAPI documentation
- 🧪 **Testing Suite** - Comprehensive unit and integration tests with Jest
- 🐳 **Docker Support** - Full containerization with multi-stage builds
- 💊 **Health Checks** - Built-in monitoring and health endpoints
- 🛡️ **Security** - Rate limiting, validation, CORS, and security headers
- 📊 **Monitoring** - Structured logging and performance tracking

## 🛠 Tech Stack

| Category | Technology |
|----------|------------|
| **Framework** | NestJS 10.x |
| **Language** | TypeScript 5.x |
| **Database** | PostgreSQL 15.x |
| **ORM** | TypeORM |
| **Authentication** | JWT + Passport |
| **Validation** | Class Validator |
| **Testing** | Jest |
| **Documentation** | Swagger/OpenAPI |
| **Container** | Docker & Docker Compose |

## 🚀 Quick Start

### Prerequisites

- Node.js >= 18.0.0
- npm >= 8.0.0  
- PostgreSQL >= 15.0
- Docker & Docker Compose (optional)

### Installation

```bash
# Clone the repository
git clone https://github.com/username/service-a.git
cd service-a

# Install dependencies
npm install

# Setup environment variables
cp .env.example .env
# Edit .env with your configuration
```

### Environment Configuration

Create a `.env` file with the following variables:

```bash
# Application
NODE_ENV=development
PORT=3000
API_PREFIX=api/v1

# Database
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USERNAME=postgres
DATABASE_PASSWORD=password
DATABASE_NAME=service_a_db

# JWT
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=24h

# Third-party APIs
PAYMENT_API_URL=https://api.payment-provider.com
PAYMENT_API_KEY=your-payment-api-key
```

### Database Setup

```bash
# Run migrations
npm run migration:run

# Seed database with sample data
npm run seed
```

### Running the Application

```bash
# Development mode with hot reload
npm run start:dev

# Production build
npm run build
npm run start:prod

# Debug mode
npm run start:debug
```

### Using Docker

```bash
# Start all services (app + database)
docker-compose up -d

# View logs
docker-compose logs -f app

# Stop all services
docker-compose down
```

The application will be available at:
- **API**: http://localhost:3000/api/v1
- **Swagger Docs**: http://localhost:3000/api/docs
- **Health Check**: http://localhost:3000/api/v1/health

## 📡 API Endpoints

<!-- ### Authentication
```http
POST /api/v1/auth/login      # User login
POST /api/v1/auth/register   # User registration  
POST /api/v1/auth/refresh    # Refresh JWT token
``` -->

### Users Management
```http
GET    /api/v1/users         # Get all users (Admin)
GET    /api/v1/users/:id     # Get user by ID
POST   /api/v1/users         # Create user
PUT    /api/v1/users/:id     # Update user
DELETE /api/v1/users/:id     # Delete user
```

<!-- ### Products Management
```http
GET    /api/v1/products      # Get all products
GET    /api/v1/products/:id  # Get product by ID
POST   /api/v1/products      # Create product (Auth required)
PUT    /api/v1/products/:id  # Update product (Auth required)
DELETE /api/v1/products/:id  # Delete product (Admin only)
``` -->

### System Health
```http
GET /api/v1/health           # Application health
GET /api/v1/health/database  # Database connectivity
```

## 🧪 Testing

```bash
# Run unit tests
npm run test

# Run tests in watch mode  
npm run test:watch

# Generate coverage report
npm run test:cov

# Run end-to-end tests
npm run test:e2e
```

## 📁 Project Structure

```
src/
├── modules/           # Feature modules
│   ├── auth/         # Authentication & authorization
│   ├── users/        # User management
│   ├── products/     # Product management
│   └── third-party/  # External API integrations
├── common/           # Shared components
│   ├── decorators/   # Custom decorators
│   ├── filters/      # Exception filters
│   ├── guards/       # Route guards
│   ├── interceptors/ # Request/response interceptors
│   └── pipes/        # Validation pipes
├── database/         # Database configuration
│   ├── migrations/   # Schema migrations
│   └── seeds/        # Data seeders
└── config/           # Environment configurations
```

## 🏗️ Architecture Patterns

This microservice implements several architectural patterns:

- **Modular Architecture** - Feature-based module organization
- **Dependency Injection** - Loose coupling between components
- **Repository Pattern** - Data access abstraction layer
- **DTO Pattern** - Request/response data validation
- **Guard Pattern** - Authentication and authorization
- **Interceptor Pattern** - Cross-cutting concerns (logging, transformation)
- **Filter Pattern** - Global exception handling

<!-- ## 🔒 Security Features

- ✅ JWT-based authentication
- ✅ Role-based access control (RBAC)
- ✅ Request rate limiting
- ✅ Input validation and sanitization
- ✅ CORS configuration
- ✅ Security headers (Helmet)
- ✅ SQL injection prevention -->

## 🚀 Deployment

### Production Build

```bash
# Build the application
npm run build

# Start in production mode
npm run start:prod
```

### Docker Deployment

```bash
# Build Docker image
docker build -t service-a:latest .

# Run container
docker run -d \
  --name service-a \
  -p 3000:3000 \
  --env-file .env.production \
  service-a:latest
```

### Environment Variables (Production)

```bash
NODE_ENV=production
PORT=3000
DATABASE_URL=postgresql://user:pass@host:5432/dbname
JWT_SECRET=your-production-secret
REDIS_URL=redis://redis-host:6379
```

## 📊 Available Scripts

| Script | Description |
|--------|-------------|
| `npm start` | Start application |
| `npm run start:dev` | Development with hot reload |
| `npm run start:debug` | Start with debugging |
| `npm run start:prod` | Production mode |
| `npm run build` | Build application |
| `npm run test` | Run unit tests |
| `npm run test:e2e` | Run integration tests |
| `npm run test:cov` | Test coverage report |
| `npm run lint` | Run ESLint |
| `npm run format` | Format with Prettier |
| `npm run migration:run` | Run database migrations |
| `npm run migration:revert` | Revert migrations |
| `npm run seed` | Seed database |

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Development Workflow

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass: `npm run test`
6. Commit with conventional commits: `git commit -m 'feat: add amazing feature'`
7. Push to your branch: `git push origin feature/amazing-feature`
8. Open a Pull Request

### Code Standards

- Follow TypeScript best practices
- Write comprehensive tests (unit + integration)
- Update documentation for new features
- Use conventional commit messages
- Maintain code coverage above 80%

## 🐛 Troubleshooting

<details>
<summary>Common Issues & Solutions</summary>

### Database Connection Error
```bash
# Check PostgreSQL service
sudo service postgresql status

# Verify connection settings in .env
# Ensure database exists and user has permissions
```

### Port Already in Use
```bash
# Find and kill process using port 3000
sudo lsof -ti:3000 | xargs kill -9

# Or change PORT in .env file
```

### Migration Issues
```bash
# Reset migrations (development only)
npm run migration:revert
npm run migration:run

# Check migration status
npm run migration:show
```
</details>

## 📈 Performance & Monitoring

- **Health Checks**: Built-in endpoints for monitoring
- **Structured Logging**: JSON formatted logs with timestamps
- **Request Tracking**: Unique request IDs for tracing
- **Error Handling**: Comprehensive error tracking
- **Metrics**: Performance and usage metrics

## 🔄 Changelog

See [CHANGELOG.md](CHANGELOG.md) for version history and changes.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Team

- **Ahmad Al-Ghalban** - *Initial work* - [@AhmadAl-Ghalban](https://github.com/AhmadAl-Ghalban)

See the list of [contributors](https://github.com/AhmadAl-Ghalban/service-a/contributors) who participated in this project.

## 🙏 Acknowledgments

- [NestJS](https://nestjs.com/) - A progressive Node.js framework
- [TypeORM](https://typeorm.io/) - Amazing ORM for TypeScript
- [PostgreSQL](https://www.postgresql.org/) - The world's most advanced open source database

## 📞 Support

- 🐛 **Bug Reports**: [GitHub Issues](https://github.com/username/service-a/issues)
- 💬 **Discussions**: [GitHub Discussions](https://github.com/username/service-a/discussions)
- 📧 **Email**: ahmadaghalban05@gmail.com

---

<p align="center">
  <b>⭐ Star this repository if it helped you!</b>
</p>

<p align="center">
  Built with ❤️ using <a href="https://nestjs.com/">NestJS</a> and <a href="https://www.typescriptlang.org/">TypeScript</a>
</p>
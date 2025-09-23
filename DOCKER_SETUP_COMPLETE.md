# 🐳 Docker Setup Guide - Inventory Management System

## Overview
Your Inventory Management System is now fully dockerized with both development and production configurations. The setup includes:

- **Frontend**: React app with Vite (development) or Nginx (production)
- **Backend**: FastAPI Python application with authentication and OCR
- **Database**: PostgreSQL with automatic schema initialization
- **Admin Interface**: pgAdmin4 for database management

## 🚀 Quick Start

### Development Environment (Recommended for coding)
```bash
# Start development environment with hot reload
./docker-start.sh

# Or using npm scripts
npm run docker:start:dev
```

### Production Environment (Optimized builds)
```bash
# Start production environment with optimized builds
./docker-start.sh prod

# Or using npm scripts  
npm run docker:start:prod
```

## 📋 Available Commands

### Main Scripts
```bash
./docker-start.sh          # Start development environment
./docker-start.sh dev       # Start development environment (explicit)
./docker-start.sh prod      # Start production environment
./docker-stop.sh            # Stop all services
./docker-stop.sh clean      # Stop services and clean volumes
```

### NPM Scripts
```bash
npm run docker:start        # Start development
npm run docker:start:dev    # Start development (explicit)
npm run docker:start:prod   # Start production
npm run docker:stop         # Stop services
npm run docker:stop:clean   # Stop and clean volumes
npm run docker:logs         # View production logs
npm run docker:logs:dev     # View development logs
npm run docker:status       # Check production status
npm run docker:status:dev   # Check development status
npm run docker:rebuild      # Rebuild development
npm run docker:rebuild:prod # Rebuild production
```

## 🌐 Service URLs

| Service | Development | Production | Description |
|---------|-------------|------------|-------------|
| **Frontend** | http://localhost:3000 | http://localhost:3000 | Main application interface |
| **Backend API** | http://localhost:8000 | http://localhost:8000 | REST API and documentation |
| **API Docs** | http://localhost:8000/docs | http://localhost:8000/docs | Swagger UI documentation |
| **pgAdmin** | http://localhost:5050 | http://localhost:5050 | Database administration |
| **Database** | localhost:5433 | localhost:5433 | PostgreSQL direct connection |

## 🔐 Default Credentials

### Application Login
- **Username**: `admin`
- **Password**: `College@2025`

### pgAdmin4 Database Management
- **Email**: `admin@inventory.com`
- **Password**: `admin123`

### Database Connection (for external tools)
- **Host**: `localhost`
- **Port**: `5433`
- **Database**: `inventory_management`
- **Username**: `postgres`
- **Password**: `gugan@2022`

## 🏗️ Architecture

### Development vs Production

#### Development Environment (`docker-compose.dev.yml`)
- **Frontend**: Vite dev server with hot reload on port 3000
- **Backend**: Python with auto-reload on file changes
- **Volumes**: Source code mounted for live editing
- **Performance**: Optimized for development workflow

#### Production Environment (`docker-compose.yml`) 
- **Frontend**: Multi-stage build with Nginx serving optimized static files
- **Backend**: Production-ready Python server
- **Performance**: Optimized builds with smaller image sizes
- **Security**: Production-ready configurations

### Docker Services

#### 🗄️ PostgreSQL Database (`postgres`)
- **Image**: `postgres:15-alpine`
- **Features**: Automatic schema initialization, performance optimizations
- **Volumes**: Persistent data storage
- **Health Check**: Automatic readiness verification

#### 🎨 Frontend (`frontend`)
- **Development**: Node.js + Vite dev server
- **Production**: Nginx serving optimized React build
- **Features**: Hot reload (dev), gzip compression (prod), API proxy

#### ⚡ Backend (`backend`)
- **Image**: Python 3.11 with FastAPI
- **Features**: OCR processing, authentication, automatic overdue notifications
- **Health Check**: API endpoint monitoring
- **Scheduler**: Automatic background tasks

#### 🔧 pgAdmin4 (`pgadmin`)
- **Image**: `dpage/pgadmin4:latest`
- **Features**: Web-based PostgreSQL administration
- **Pre-configured**: Server connection settings included

## 📁 Docker Files Structure

```
├── Dockerfile                    # Backend Python application
├── frontend.Dockerfile           # Frontend React application (production)
├── docker-compose.yml           # Production configuration
├── docker-compose.dev.yml       # Development configuration  
├── nginx.conf                   # Nginx configuration for production frontend
├── docker-start.sh              # Main startup script
├── docker-stop.sh               # Shutdown script
└── unified_database_schema.sql  # Database initialization
```

## 🔧 Troubleshooting

### Service Health Issues
Check individual service logs:
```bash
# Development
docker-compose -f docker-compose.dev.yml logs <service-name>

# Production  
docker-compose logs <service-name>
```

### Database Connection Issues
1. Wait for PostgreSQL to fully initialize (can take 30-60 seconds)
2. Check database health: `docker-compose ps`
3. Verify schema initialization in logs

### Frontend Build Issues
1. Clear Docker build cache: `docker system prune -f`
2. Rebuild with no cache: `npm run docker:rebuild:prod`

### Port Conflicts
If ports are already in use:
1. Stop conflicting services
2. Or modify port mappings in docker-compose files

### Performance Issues
1. Increase Docker memory allocation (4GB+ recommended)
2. Use development environment for coding
3. Use production environment for testing/demos

## 📊 Monitoring

### View Logs
```bash
# All services (development)
docker-compose -f docker-compose.dev.yml logs -f

# All services (production)
docker-compose logs -f

# Specific service
docker-compose logs -f backend
```

### Check Status
```bash
# Development
docker-compose -f docker-compose.dev.yml ps

# Production
docker-compose ps
```

### Resource Usage
```bash
docker stats
```

## 🧹 Maintenance

### Regular Cleanup
```bash
# Stop and clean everything
./docker-stop.sh clean

# Remove unused Docker resources
docker system prune -f

# Remove unused volumes
docker volume prune -f
```

### Database Backup
```bash
# Create backup
docker exec inventory_postgres pg_dump -U postgres inventory_management > backup.sql

# Restore backup
docker exec -i inventory_postgres psql -U postgres inventory_management < backup.sql
```

## 🔄 Updates and Development

### Making Code Changes

#### Frontend Changes
- **Development**: Changes reflect immediately with hot reload
- **Production**: Requires rebuild (`./docker-stop.sh && ./docker-start.sh prod`)

#### Backend Changes  
- **Development**: Auto-reload on file changes
- **Production**: Requires rebuild

#### Database Schema Changes
1. Update `unified_database_schema.sql`
2. Stop services: `./docker-stop.sh clean`
3. Restart: `./docker-start.sh`

### Environment Variables
Key configurations in docker-compose files:
- `VITE_API_BASE_URL`: Frontend API endpoint
- `DATABASE_URL`: Backend database connection
- `CORS_ORIGINS`: Allowed frontend origins
- `JWT_SECRET_KEY`: Authentication security

## 📈 Production Deployment

### Deployment Checklist
1. ✅ Update environment variables for production
2. ✅ Set secure JWT secret key
3. ✅ Configure proper CORS origins
4. ✅ Set up SSL/TLS certificates (external)
5. ✅ Configure backup strategy
6. ✅ Set up monitoring and logging
7. ✅ Test all functionality

### Security Notes
- Change default passwords in production
- Use environment files (.env) for sensitive data
- Configure firewalls for exposed ports
- Regular security updates

## 🎉 Success!

Your Inventory Management System is now fully dockerized! 

**Next Steps:**
1. Start with development environment: `./docker-start.sh`
2. Open http://localhost:3000 in your browser
3. Login with admin/College@2025
4. Begin using your inventory system!

For questions or issues, check the troubleshooting section above or review the logs.
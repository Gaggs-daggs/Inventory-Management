#!/bin/bash

echo "� Starting Dockerized Inventory Management System..."
echo "======================================================"

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker and try again."
    exit 1
fi

echo "✅ Docker is running"
echo ""

# Production deployment
if [ "$1" = "prod" ] || [ "$1" = "production" ]; then
    echo "🏭 Starting PRODUCTION environment..."
    echo "Frontend: http://localhost:3000 (Nginx served)"
    echo "Backend API: http://localhost:8000"
    echo "pgAdmin: http://localhost:5050"
    echo "Database: localhost:5433"
    echo ""
    
    # Stop and remove existing containers
    echo "🛑 Stopping existing containers..."
    docker-compose down -v
    
    # Build and start production services
    echo "🏗️  Building production services..."
    docker-compose build --no-cache
    docker-compose up -d
    
    echo "✅ Production services started!"
    
# Development deployment  
else
    echo "🛠️  Starting DEVELOPMENT environment..."
    echo "Frontend: http://localhost:3000 (with hot reload)"
    echo "Backend API: http://localhost:8000 (with auto-reload)"
    echo "pgAdmin: http://localhost:5050"
    echo "Database: localhost:5433"
    echo ""
    
    # Stop and remove existing containers
    echo "🛑 Stopping existing containers..."
    docker-compose -f docker-compose.dev.yml down -v
    
    # Build and start development services
    echo "🏗️  Building development services..."
    docker-compose -f docker-compose.dev.yml build --no-cache
    docker-compose -f docker-compose.dev.yml up -d
    
    echo "✅ Development services started!"
fi

echo ""
echo "⏳ Waiting for services to be ready..."
sleep 15

# Check service status
echo ""
echo "📊 Service Status:"
if [ "$1" = "prod" ] || [ "$1" = "production" ]; then
    docker-compose ps
else
    docker-compose -f docker-compose.dev.yml ps
fi

echo ""
echo "🎉 All services are running!"
echo "======================================================"
echo "🌐 Application URLs:"
echo "   • Main App: http://localhost:3000"
echo "   • API Docs: http://localhost:8000/docs" 
echo "   • pgAdmin: http://localhost:5050"
echo ""
echo "� Default Credentials:"
echo "   • App Login: admin / College@2025"
echo "   • pgAdmin: admin@inventory.com / admin123"
echo ""
echo "💡 Useful Commands:"
if [ "$1" = "prod" ] || [ "$1" = "production" ]; then
    echo "   • View logs: docker-compose logs -f"
    echo "   • Stop services: docker-compose down"
else
    echo "   • View logs: docker-compose -f docker-compose.dev.yml logs -f"
    echo "   • Stop services: docker-compose -f docker-compose.dev.yml down"
fi
echo "   • Restart: ./docker-start.sh"
echo "======================================================"
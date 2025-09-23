#!/bin/bash

echo "🛑 Stopping Dockerized Inventory Management System..."
echo "======================================================"

# Function to stop services
stop_services() {
    local compose_file=$1
    local env_name=$2
    
    echo "🔄 Stopping $env_name services..."
    
    if [ -n "$compose_file" ]; then
        docker-compose -f "$compose_file" down
    else
        docker-compose down
    fi
    
    echo "✅ $env_name services stopped!"
}

# Check what's running and stop accordingly
if docker-compose -f docker-compose.dev.yml ps -q > /dev/null 2>&1; then
    if [ "$(docker-compose -f docker-compose.dev.yml ps -q | wc -l)" -gt 0 ]; then
        stop_services "docker-compose.dev.yml" "Development"
    fi
fi

if docker-compose ps -q > /dev/null 2>&1; then
    if [ "$(docker-compose ps -q | wc -l)" -gt 0 ]; then
        stop_services "" "Production"
    fi
fi

# Clean up option
if [ "$1" = "clean" ] || [ "$1" = "--clean" ]; then
    echo ""
    echo "🧹 Cleaning up volumes and images..."
    docker-compose down -v --remove-orphans
    docker-compose -f docker-compose.dev.yml down -v --remove-orphans
    docker system prune -f
    echo "✅ Cleanup complete!"
fi

echo ""
echo "🎉 All services stopped!"
echo ""
echo "💡 To start again:"
echo "   • Development: ./docker-start.sh"
echo "   • Production:  ./docker-start.sh prod"
echo "======================================================"
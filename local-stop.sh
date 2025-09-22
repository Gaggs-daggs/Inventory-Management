#!/bin/bash

echo "🛑 Stopping Inventory Management System..."

# Kill backend processes
echo "🔧 Stopping Backend..."
pkill -f "python3 main.py" 2>/dev/null || true
lsof -ti :8000 | xargs kill -9 2>/dev/null || true

# Kill frontend processes  
echo "📱 Stopping Frontend..."
pkill -f "npm run dev" 2>/dev/null || true
pkill -f "vite" 2>/dev/null || true
lsof -ti :5173 | xargs kill -9 2>/dev/null || true

echo "✅ All services stopped"
echo "💡 PostgreSQL is still running. To stop it: brew services stop postgresql@15"
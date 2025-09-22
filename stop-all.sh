#!/bin/bash

echo "🛑 Stopping Inventory Management System..."

# Kill all node processes (frontend)
echo "🛑 Stopping Frontend servers..."
pkill -f "vite" 2>/dev/null || true
pkill -f "npm run dev" 2>/dev/null || true

# Kill all python main.py processes (backend)
echo "🛑 Stopping Backend servers..."
pkill -f "python3 main.py" 2>/dev/null || true
pkill -f "main.py" 2>/dev/null || true

# Kill by port if needed
echo "🛑 Cleaning up ports 3000 and 8000..."
lsof -ti:3000 | xargs kill -9 2>/dev/null || true
lsof -ti:8000 | xargs kill -9 2>/dev/null || true

# Clean up any old PID files
rm -f .backend.pid .frontend.pid 2>/dev/null || true

echo "✅ All services stopped!"
echo "� You can also manually close the Terminal windows if they're still open."

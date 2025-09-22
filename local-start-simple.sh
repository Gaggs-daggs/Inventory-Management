#!/bin/bash

echo "🚀 Starting Inventory Management System..."

# Set proper PATH
export PATH="/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:$PATH"

# Kill any existing processes
echo "🧹 Cleaning up existing processes..."
pkill -f "python3 main.py" 2>/dev/null || true
pkill -f "npm run dev" 2>/dev/null || true
pkill -f "vite" 2>/dev/null || true
lsof -ti :8000 | xargs kill -9 2>/dev/null || true
lsof -ti :5173 | xargs kill -9 2>/dev/null || true
lsof -ti :3000 | xargs kill -9 2>/dev/null || true
sleep 2

# Start PostgreSQL if not running
echo "🐘 Starting PostgreSQL..."
if ! brew services list | grep postgresql@15 | grep started > /dev/null; then
    brew services start postgresql@15
    echo "✅ PostgreSQL started"
else
    echo "✅ PostgreSQL already running"
fi

# Create logs directory if it doesn't exist
mkdir -p logs

# Start Backend
echo "🔧 Starting Backend Server..."
cd backend
python3 main.py > ../logs/backend.log 2>&1 &
BACKEND_PID=$!
echo "✅ Backend started with PID: $BACKEND_PID (logs: logs/backend.log)"
cd ..

# Wait for backend to start
echo "⏳ Waiting for backend to start..."
sleep 3

# Check if backend is responding
if curl -s http://localhost:8000/docs > /dev/null; then
    echo "✅ Backend is responding on http://localhost:8000"
else
    echo "⚠️  Backend might not be ready yet, continuing..."
fi

# Start Frontend
echo "📱 Starting Frontend Server..."
npm run dev > logs/frontend.log 2>&1 &
FRONTEND_PID=$!
echo "✅ Frontend started with PID: $FRONTEND_PID (logs: logs/frontend.log)"

# Wait for frontend to start
echo "⏳ Waiting for frontend to start..."
sleep 5

# Check if frontend is responding
if curl -s http://localhost:5173 > /dev/null 2>&1; then
    echo "✅ Frontend is responding on http://localhost:5173"
    FRONTEND_URL="http://localhost:5173"
elif curl -s http://localhost:3000 > /dev/null 2>&1; then
    echo "✅ Frontend is responding on http://localhost:3000"
    FRONTEND_URL="http://localhost:3000"
else
    echo "⚠️  Frontend might not be ready yet"
    FRONTEND_URL="http://localhost:5173 or http://localhost:3000"
fi

echo ""
echo "🎉 System Started Successfully!"
echo "📊 Frontend: $FRONTEND_URL"
echo "🔧 Backend:  http://localhost:8000"
echo "📖 API Docs: http://localhost:8000/docs"
echo ""
echo "📝 Process IDs:"
echo "   Backend PID:  $BACKEND_PID"
echo "   Frontend PID: $FRONTEND_PID"
echo ""
echo "📋 To view logs:"
echo "   Backend:  tail -f logs/backend.log"
echo "   Frontend: tail -f logs/frontend.log"
echo ""
echo "To stop the system, run: npm run local-stop"
echo "To check status, run: npm run local-status"
echo ""
echo "Press Ctrl+C to stop all services"

# Function to cleanup on exit
cleanup() {
    echo ""
    echo "🛑 Stopping services..."
    kill $BACKEND_PID 2>/dev/null || true
    kill $FRONTEND_PID 2>/dev/null || true
    pkill -f "python3 main.py" 2>/dev/null || true
    pkill -f "npm run dev" 2>/dev/null || true
    pkill -f "vite" 2>/dev/null || true
    lsof -ti :8000 | xargs kill -9 2>/dev/null || true
    lsof -ti :5173 | xargs kill -9 2>/dev/null || true
    lsof -ti :3000 | xargs kill -9 2>/dev/null || true
    echo "✅ All services stopped"
    exit 0
}

# Set trap to cleanup on script exit
trap cleanup SIGINT SIGTERM

# Wait for user to stop
wait
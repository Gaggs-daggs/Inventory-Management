#!/bin/bash

echo "🚀 Starting Inventory Management System in separate Terminal windows..."

# Get the current directory
CURRENT_DIR=$(pwd)

# Set PATH to include Homebrew
export PATH="/opt/homebrew/bin:$PATH"

# Kill any existing processes
echo "🧹 Cleaning up existing processes..."
pkill -f "python3 main.py" 2>/dev/null || true
pkill -f "npm run dev" 2>/dev/null || true
pkill -f "vite" 2>/dev/null || true
sleep 2

# Start PostgreSQL if not running
echo "🐘 Starting PostgreSQL..."
if ! brew services list | grep postgresql@15 | grep started > /dev/null; then
    brew services start postgresql@15
    echo "✅ PostgreSQL started"
else
    echo "✅ PostgreSQL already running"
fi

# Open new Terminal window for Backend
echo "🔧 Opening Backend in new Terminal window..."
osascript <<EOF
tell application "Terminal"
    do script "cd '$CURRENT_DIR/backend' && echo '🔧 Starting Backend Server...' && python3 main.py"
    set current settings of tab 1 of front window to settings set "Pro"
    set the name of tab 1 of front window to "Backend (Port 8000)"
end tell
EOF

# Wait a moment for backend to start
sleep 3

# Open new Terminal window for Frontend
echo "📱 Opening Frontend in new Terminal window..."
osascript <<EOF
tell application "Terminal"
    do script "cd '$CURRENT_DIR' && export PATH='/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:\$PATH' && echo '📱 Starting Frontend Server...' && /opt/homebrew/bin/npm run dev"
    set current settings of tab 1 of front window to settings set "Pro"
    set the name of tab 1 of front window to "Frontend (Port 5173)"
end tell
EOF

echo ""
echo "🎉 System Starting in Terminal Windows!"
echo ""
echo "📊 Services will be available at:"
echo "   Frontend: http://localhost:5173"
echo "   Backend:  http://localhost:8000"
echo "   API Docs: http://localhost:8000/docs"
echo ""
echo "� Each service is running in its own Terminal window"
echo "� Close the Terminal windows to stop the services"
echo "💡 Or run: npm run local-stop"
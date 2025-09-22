#!/bin/bash#!/bin/bash#!/bin/bash



echo "🚀 Starting Inventory Management System..."



# Start PostgreSQL# Get the current directory for the scripts## Open new Terminal window for Backend

echo "🐘 Starting PostgreSQL..."

brew services start postgresql@15CURRENT_DIR=$(pwd)echo "🔧 Starting Backend in new Terminal window..."



# Start Backend in new Terminal windowosascript -e 'tell application "Terminal" to do script "'"$CURRENT_DIR/start-backend.sh"'"'

echo "🔧 Starting Backend in new Terminal window..."

open -a Terminal ./start-backend.shecho "🚀 Starting Inventory Management System..."



# Wait for backend to startecho "📍 Project directory: $CURRENT_DIR"# Wait a moment for backend to start

sleep 3

sleep 3

# Start Frontend in new Terminal window

echo "📱 Starting Frontend in new Terminal window..."# Start PostgreSQL

open -a Terminal ./start-frontend.sh

echo "🐘 Starting PostgreSQL..."# Open new Terminal window for Frontend  

echo ""

echo "✅ Services are starting in separate Terminal windows!"brew services start postgresql@15echo "📱 Starting Frontend in new Terminal window..."

echo ""

echo "📱 Frontend: http://localhost:3000"osascript -e 'tell application "Terminal" to do script "'"$CURRENT_DIR/start-frontend.sh"'"'n new Terminal window for Frontend  

echo "🔧 Backend API: http://localhost:8000"

echo "📊 API Docs: http://localhost:8000/docs"# Start Backend in new Terminal window using open commandecho "📱 Starting Frontend in new Terminal window..."

echo ""

echo "⚠️  To stop services, close the Terminal windows or run: ./stop-all.sh"echo "🔧 Starting Backend in new Terminal window..."osascript -e "tell application \"Terminal\" to do script \"cd '$CURRENT_DIR' && echo '📱 Starting Frontend Server...' && source ~/.zshrc && export PATH='/opt/homebrew/bin:\$PATH' && which npm && npm run dev\"" current directory for the scripts

open -a Terminal "$CURRENT_DIR/start-backend.sh"CURRENT_DIR=$(pwd)



# Wait a moment for backend to startecho "🚀 Starting Inventory Management System..."

sleep 3echo "📍 Project directory: $CURRENT_DIR"



# Start Frontend in new Terminal window using open command# Start PostgreSQL

echo "📱 Starting Frontend in new Terminal window..."echo "🐘 Starting PostgreSQL..."

open -a Terminal "$CURRENT_DIR/start-frontend.sh"brew services start postgresql@15



echo ""# Open new Terminal window for Backend

echo "✅ Services are starting in separate Terminal windows!"echo "🔧 Starting Backend in new Terminal window..."

echo ""osascript -e "tell application \"Terminal\" to do script \"cd '$CURRENT_DIR/backend' && echo '🔧 Starting Backend Server...' && source ~/.zshrc && which python3 && python3 main.py\""

echo "📱 Frontend: http://localhost:3000"

echo "🔧 Backend API: http://localhost:8000"# Wait a moment for backend to start

echo "📊 API Docs: http://localhost:8000/docs"sleep 3

echo "🐘 pgAdmin: Open pgAdmin 4 application"

echo ""# Open new Terminal window for Frontend  

echo "⚠️  To stop services, close the Terminal windows or run: ./stop-all.sh"echo "📱 Starting Frontend in new Terminal window..."
osascript -e "tell application \"Terminal\" to do script \"cd '$CURRENT_DIR' && echo '� Starting Frontend Server...' && export PATH='/opt/homebrew/bin:\$PATH' && npm run dev\""

echo ""
echo "✅ Services are starting in separate Terminal windows!"
echo ""
echo "📱 Frontend: http://localhost:3000"
echo "🔧 Backend API: http://localhost:8000"
echo "📊 API Docs: http://localhost:8000/docs"
echo "🐘 pgAdmin: Open pgAdmin 4 application"
echo ""
echo "⚠️  To stop services, close the Terminal windows or run: ./stop-all.sh"

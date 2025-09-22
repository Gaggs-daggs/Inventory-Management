#!/bin/bash

echo "📊 Inventory Management System Status"
echo "===================================="

# Check PostgreSQL
echo "🐘 PostgreSQL Status:"
if brew services list | grep postgresql@15 | grep started > /dev/null; then
    echo "   ✅ Running"
else
    echo "   ❌ Not running"
fi

# Check Backend (Port 8000)
echo ""
echo "🔧 Backend Status (Port 8000):"
if lsof -i :8000 > /dev/null 2>&1; then
    echo "   ✅ Running"
    if curl -s http://localhost:8000/docs > /dev/null; then
        echo "   ✅ API responding"
    else
        echo "   ⚠️  Port occupied but API not responding"
    fi
else
    echo "   ❌ Not running"
fi

# Check Frontend (Port 5173)
echo ""
echo "📱 Frontend Status (Port 5173):"
if lsof -i :5173 > /dev/null 2>&1; then
    echo "   ✅ Running"
    if curl -s http://localhost:5173 > /dev/null; then
        echo "   ✅ Web server responding"
    else
        echo "   ⚠️  Port occupied but web server not responding"
    fi
else
    echo "   ❌ Not running"
fi

echo ""
echo "🌐 Access URLs:"
echo "   Frontend: http://localhost:5173"
echo "   Backend:  http://localhost:8000"
echo "   API Docs: http://localhost:8000/docs"
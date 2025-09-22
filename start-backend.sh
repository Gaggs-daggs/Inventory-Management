#!/bin/bash
cd /Users/gugank/inventory-with-better-ui-/backend
echo "🔧 Starting Backend Server..."
echo "Setting up environment..."

# Verify python3 is available
if ! command -v python3 &> /dev/null; then
    echo "❌ python3 not found"
    exit 1
fi

echo "✅ python3 found at: $(which python3)"

# Start the backend
python3 main.py
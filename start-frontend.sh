#!/bin/bash
cd /Users/gugank/inventory-with-better-ui-
echo "📱 Starting Frontend Server..."
echo "Setting up environment..."

# Set PATH
export PATH="/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:$PATH"

# Verify npm is available
if ! command -v npm &> /dev/null; then
    echo "❌ npm not found in PATH"
    echo "Current PATH: $PATH"
    exit 1
fi

echo "✅ npm found at: $(which npm)"
echo "✅ node found at: $(which node)"

# Start the frontend
npm run dev
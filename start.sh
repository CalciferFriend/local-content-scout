#!/bin/bash
# Local Content Scout - Quick Start Script

echo "🚀 Starting Local Content Scout..."
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    echo ""
fi

# Check for .env.local
if [ ! -f ".env.local" ]; then
    echo "⚠️  No .env.local found - app will use demo data"
    echo "   To use real Virlo API, create .env.local with:"
    echo "   VIRLO_API_KEY=your_key_here"
    echo ""
fi

echo "✨ Starting development server..."
echo "   Local: http://localhost:3000"
echo ""
echo "   Press Ctrl+C to stop"
echo ""

npm run dev

#!/bin/bash
# Quick Start Script for Backend

echo "🚀 Church Management System - Backend Setup"
echo "==========================================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo "✓ Node.js is installed: $(node -v)"
echo "✓ npm is installed: $(npm -v)"

# Navigate to backend directory
echo ""
echo "📂 Installing dependencies..."
npm install

echo ""
echo "✓ Dependencies installed!"
echo ""
echo "📝 Configuration:"
echo "   - Check and update .env file with your settings"
echo "   - Ensure MongoDB is running"
echo ""
echo "🎯 To start the server, run:"
echo "   npm run dev     (Development with auto-reload)"
echo "   npm start       (Production)"
echo ""
echo "📊 API will be available at: http://localhost:5000"
echo "📡 Health check: http://localhost:5000/api/health"
echo ""
echo "✅ Setup complete!"

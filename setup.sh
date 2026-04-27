#!/bin/bash

echo "Setting up EmoSense Application..."
echo

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is not installed. Please install Python 3.8+ first."
    exit 1
fi

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 16+ first."
    exit 1
fi

echo "✅ Prerequisites check passed"
echo

# Install Python dependencies
echo "📦 Installing Python dependencies..."
pip install -r requirements.txt

# Install Node.js backend dependencies
echo "📦 Installing Node.js backend dependencies..."
cd backend
npm install
cd ..

# Install React frontend dependencies
echo "📦 Installing React frontend dependencies..."
cd frontend
npm install
cd ..

# Create environment files
echo "⚙️ Setting up environment files..."
cp backend/.env.example backend/.env
echo "REACT_APP_API_URL=http://localhost:3001/api" > frontend/.env

echo
echo "🎉 Setup completed successfully!"
echo
echo "To start the application:"
echo "1. Run './start.sh' (Linux/Mac) or 'start.bat' (Windows)"
echo "2. Or start each service manually:"
echo "   - Python API: python flask_api.py"
echo "   - Backend: cd backend && npm start"
echo "   - Frontend: cd frontend && npm start"
echo
echo "Access the application at: http://localhost:3000"

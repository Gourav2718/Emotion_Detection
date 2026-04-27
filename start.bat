@echo off
echo Starting EmoSense Application...
echo.

echo 1. Starting Python Flask API...
start "Python API" cmd /k "python flask_api.py"

echo 2. Starting Node.js Backend...
cd backend
start "Node Backend" cmd /k "npm start"
cd ..

echo 3. Starting React Frontend...
cd frontend
start "React Frontend" cmd /k "npm start"
cd ..

echo.
echo All services are starting...
echo - Python API: http://localhost:5000
echo - Backend API: http://localhost:3001
echo - Frontend: http://localhost:3000
echo.
echo Press any key to exit...
pause >nul

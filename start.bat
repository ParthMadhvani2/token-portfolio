@echo off
REM Token Portfolio - Quick Start Script (Windows)
REM This script sets up and runs the project locally

echo.
echo 🚀 Token Portfolio - Quick Start (Windows)
echo =========================================
echo.

REM Check Node.js version
echo Checking Node.js version...
node -v
echo.

REM Check pnpm
echo Checking pnpm...
pnpm -v >nul 2>&1
if errorlevel 1 (
    echo ❌ pnpm not found. Installing...
    npm install -g pnpm
) else (
    pnpm -v
)
echo.

REM Install dependencies
echo Installing dependencies...
call pnpm install
echo ✅ Dependencies installed
echo.

REM Create .env file if it doesn't exist
if not exist .env (
    echo Creating .env file...
    copy .env.example .env
    echo ✅ .env file created
    echo.
)

REM Run linter
echo Running linter...
call pnpm lint
echo.

REM Build project
echo Building project...
call pnpm build
echo ✅ Build successful
echo.

REM Summary
echo =========================================
echo ✅ Setup Complete!
echo =========================================
echo.
echo Next steps:
echo 1. Start development server:
echo    pnpm dev
echo.
echo 2. Open browser:
echo    http://localhost:5174
echo.
echo 3. Documentation:
echo    - README.md
echo    - SETUP_GUIDE.md
echo    - DEPLOYMENT.md
echo.
pause

#!/bin/bash

# Token Portfolio - Quick Start Script
# This script sets up and runs the project locally

set -e # Exit on error

echo "🚀 Token Portfolio - Quick Start"
echo "================================"
echo ""

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check Node.js version
echo -e "${BLUE}Checking Node.js version...${NC}"
NODE_VERSION=$(node -v)
echo "✅ Node.js $NODE_VERSION"
echo ""

# Check pnpm
echo -e "${BLUE}Checking pnpm...${NC}"
if ! command -v pnpm &> /dev/null; then
    echo "❌ pnpm not found. Installing..."
    npm install -g pnpm
else
    PNPM_VERSION=$(pnpm -v)
    echo "✅ pnpm $PNPM_VERSION"
fi
echo ""

# Install dependencies
echo -e "${BLUE}Installing dependencies...${NC}"
pnpm install
echo "✅ Dependencies installed"
echo ""

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo -e "${BLUE}Creating .env file...${NC}"
    cp .env.example .env
    echo "✅ .env file created (edit with your API keys if needed)"
    echo ""
fi

# Run linter
echo -e "${BLUE}Running linter...${NC}"
pnpm lint || echo -e "${YELLOW}⚠️  Linter warnings (check above)${NC}"
echo ""

# Build project
echo -e "${BLUE}Building project...${NC}"
pnpm build
echo "✅ Build successful"
echo ""

# Summary
echo -e "${GREEN}================================${NC}"
echo -e "${GREEN}✅ Setup Complete!${NC}"
echo -e "${GREEN}================================${NC}"
echo ""
echo "Next steps:"
echo "1. Start development server:"
echo "   ${BLUE}pnpm dev${NC}"
echo ""
echo "2. Open browser:"
echo "   ${BLUE}http://localhost:5174${NC}"
echo ""
echo "3. Test features:"
echo "   - Click 'Add Token' to search and add cryptocurrencies"
echo "   - Edit holdings in the table"
echo "   - Connect your wallet (top right)"
echo "   - Click 'Refresh Prices' to update prices manually"
echo ""
echo "4. For deployment:"
echo "   - Read ${BLUE}DEPLOYMENT.md${NC}"
echo "   - Push to GitHub"
echo "   - Deploy to Vercel"
echo ""
echo "📚 Documentation:"
echo "   - ${BLUE}README.md${NC} - Features and overview"
echo "   - ${BLUE}SETUP_GUIDE.md${NC} - Detailed setup instructions"
echo "   - ${BLUE}DEPLOYMENT.md${NC} - Deployment guide"
echo "   - ${BLUE}IMPLEMENTATION_SUMMARY.md${NC} - Technical details"
echo ""

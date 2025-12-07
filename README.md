# Token Portfolio

A modern, responsive cryptocurrency portfolio tracker built with React, Vite, TypeScript, and Redux. Track your token holdings in real-time with live price updates, portfolio analytics, and wallet integration.

## Features

- ✅ **Real-time Price Updates**: Live crypto prices from CoinGecko API
- ✅ **Portfolio Dashboard**: Total value, asset distribution donut chart, and sparkline analytics
- ✅ **Watchlist Management**: Add, edit holdings, remove tokens with infinite scroll
- ✅ **Trending Tokens**: Browse trending coins or search by name/symbol
- ✅ **Wallet Integration**: Connect with wagmi + RainbowKit (MetaMask, WalletConnect, etc.)
- ✅ **Data Persistence**: Local storage persistence with automatic restore
- ✅ **Performance Optimized**: Memoized selectors, virtualization, debounced updates
- ✅ **Fully Responsive**: Desktop and mobile-optimized UI
- ✅ **Dark/Light Compatible**: Clean, modern Tailwind CSS design

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite
- **State Management**: Redux Toolkit + RTK Query
- **Styling**: Tailwind CSS v4
- **Charts**: Chart.js + react-chartjs-2
- **API**: CoinGecko (free public API)
- **Wallet**: wagmi v2 + RainbowKit
- **Build**: Vite 7
- **Persistence**: redux-persist

## Local Setup

### Prerequisites

- Node.js 18+ (recommended: 20 LTS)
- pnpm (or npm/yarn)

### Installation

```bash
# Clone repository (or cd to existing project)
cd /Users/parthmadhvani/Desktop/token-portfolio

# Install dependencies
pnpm install

# Create .env file (optional - for API keys)
cp .env.example .env
```

### Development

```bash
# Start dev server (HMR enabled)
pnpm dev
# Server will run on http://localhost:5174/ (or next available port)

# Lint code
pnpm lint

# Format code (optional)
pnpm format
```

### Production Build

```bash
# Build optimized production bundle
pnpm build

# Preview production build locally
pnpm preview
```

## Project Structure

```
src/
├── api/                    # CoinGecko API integration (RTK Query)
├── app/                    # Redux store configuration
├── components/             # Shared UI components
│   ├── DonutChart.tsx     # Portfolio distribution chart
│   ├── Loading.tsx        # Loading spinner & skeleton
│   ├── Sparkline.tsx      # 7-day price chart sparklines
│   ├── Error.tsx          # Error state component
│   └── PaginationFooter.tsx
├── contexts/              # React contexts (WalletContext)
├── features/
│   ├── portfolio/         # Portfolio dashboard
│   │   ├── PortfolioCard.tsx
│   │   ├── portfolioSlice.ts
│   │   └── portfolioSelectors.ts
│   └── watchlist/         # Token watchlist
│       ├── AddTokenModal.tsx      # Infinite scroll token search
│       ├── WatchlistTable.tsx     # Editable holdings table
│       └── watchlistSlice.ts
├── hooks/
│   └── useInfiniteTokens.ts       # Infinite scroll hook
├── pages/
│   └── Home.tsx           # Main page
└── styles/
    └── tailwind.css       # Tailwind configuration
```

## Usage

### 1. Add Tokens to Watchlist

- Click **"+ Add Token"** button
- Search by name/symbol or browse **Trending** tokens
- Select one or more tokens (checkboxes)
- Click **"Add to Watchlist"**

### 2. Manage Holdings

- Edit holdings in the **Holdings** column (table)
- Changes auto-persist to local storage
- Portfolio total updates in real-time

### 3. View Portfolio Analytics

- **Portfolio Total**: Sum of all asset values
- **Asset Distribution**: Donut chart showing allocation %
- **Last Updated**: Timestamp of latest price refresh
- **24h Change**: Per-token 24-hour price change (green/red)
- **Sparklines**: 7-day price history per token

### 4. Refresh Prices

- Click **"Refresh Prices"** button in table footer
- Manually fetch latest prices from CoinGecko

### 5. Connect Wallet

- Click **"Connect"** button in header
- Choose wallet (MetaMask, Coinbase Wallet, etc.)
- Connected address displays in header
- Watchlist persists across wallet connections

## State Management

### Redux Slices

- **watchlist**: Token list with holdings
- **portfolio**: Last updated timestamp
- **coingeckoApi**: RTK Query cache for prices & search

### Persistence

- Watchlist tokens persisted to localStorage
- Automatic restore on app reload
- Redux-persist middleware handles serialization

## API Integration

### CoinGecko Endpoints

```
/coins/markets       - Get prices, 24h %, sparklines
/search/trending     - Get trending tokens
/search?query=...    - Search by token name/symbol
/coins/list          - Paginated token list (infinite scroll)
```

### Environment Variables

```env
# Optional: Higher rate limits (get free key at coingecko.com/en/api/documentation)
VITE_COINGECKO_API_KEY=your_api_key_here

# Wallet Connect Project ID (optional - for enhanced wallet connect)
VITE_WALLET_CONNECT_PROJECT_ID=your_project_id
```

## Performance Optimizations

- **React.memo**: Memoized components (Sparkline, TableRow, DonutChart)
- **Selectors**: createSelector from Redux Toolkit for memoization
- **RTK Query**: Automatic caching and cache invalidation
- **Code Splitting**: Lazy loading of charts and wallet context
- **CSS-in-JS**: Tailwind purging unused classes
- **Debouncing**: Holdings updates debounced before persist

## Responsive Design

- **Desktop**: Full table layout with side-by-side portfolio card
- **Tablet**: Stacked layout with responsive spacing
- **Mobile**: Single column, horizontal scroll table, touch-optimized

### Breakpoints

- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px

## Wallet Integration

Uses **wagmi** v2 + **RainbowKit** for multi-wallet support:

- MetaMask
- Coinbase Wallet
- WalletConnect
- And 50+ others

Connected status displays in header with address truncation.

## Build & Deployment

### GitHub Setup

```bash
# Initialize git (if not already)
git init

# Add files
git add .
git commit -m "Initial commit: Token Portfolio"

# Add remote
git remote add origin https://github.com/yourusername/token-portfolio.git
git branch -M main
git push -u origin main
```

### Deploy to Vercel

1. Connect GitHub repo to Vercel
2. Set environment variables (if using API key):
   - `VITE_COINGECKO_API_KEY`
   - `VITE_WALLET_CONNECT_PROJECT_ID`
3. Build command: `pnpm build`
4. Output directory: `dist`
5. Push to main branch to auto-deploy

### Deploy to Netlify

1. Connect GitHub repo to Netlify
2. Build command: `pnpm build`
3. Publish directory: `dist`
4. Add environment variables in settings
5. Auto-deploys on push

## Troubleshooting

### Port Already in Use

If port 5173/5174 is busy:

```bash
pnpm dev --port 3000
```

### Wallet Connect Not Working

- Verify `VITE_WALLET_CONNECT_PROJECT_ID` is set
- Create project ID at [WalletConnect Cloud](https://cloud.walletconnect.com)

### Prices Not Updating

- Check network tab for CoinGecko API calls
- Verify API key if using private key
- Fallback: Public API doesn't require key

### Local Storage Not Persisting

- Check browser DevTools > Application > Local Storage
- Clear cache if issues persist: Settings > Clear browsing data

## Security Considerations

- ✅ No private keys stored locally (wagmi handles securely)
- ✅ API requests use HTTPS only
- ✅ Input validation on holdings (non-negative numbers)
- ✅ XSS protection via React's built-in escaping
- ✅ CSRF tokens not needed (read-only API calls)

## Performance Metrics

- **First Load**: ~2s (includes wallet library)
- **Core App**: ~500ms
- **Price Refresh**: ~200ms
- **Bundle Size**: ~1.1MB (gzipped: ~352KB with RainbowKit)

## Future Enhancements

- [ ] Chart.js advanced analytics (gains/losses)
- [ ] Portfolio alerts (price thresholds)
- [ ] Export portfolio to CSV/PDF
- [ ] Multiple portfolio support
- [ ] Dark mode toggle
- [ ] Staking rewards tracking
- [ ] Tax report generation
- [ ] Mobile app (React Native)

## Contributing

Contributions welcome! Please:

1. Fork the repo
2. Create a feature branch
3. Follow ESLint/Prettier rules
4. Submit pull request

## License

MIT - Feel free to use for personal or commercial projects

## Support

- Issues: [GitHub Issues](https://github.com/yourusername/token-portfolio/issues)
- Email: your.email@example.com

---

**Built with ❤️ for crypto enthusiasts**
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

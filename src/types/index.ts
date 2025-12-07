export interface PriceData {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  price_change_percentage_24h: number;
  market_cap: number;
  sparkline_in_7d?: {
    price: number[];
  };
}

export interface PortfolioToken {
  id: string;
  symbol: string;
  name: string;
  image?: string;
  holdings: number;
}

export interface PortfolioStats {
  totalValue: number;
  totalHoldings: number;
  bestPerformer: PortfolioToken | null;
  worstPerformer: PortfolioToken | null;
  lastUpdated: number | null;
}

export type ToastType = "success" | "error" | "info" | "warning";

export interface Toast {
  id: string;
  type: ToastType;
  message: string;
  duration?: number;
}

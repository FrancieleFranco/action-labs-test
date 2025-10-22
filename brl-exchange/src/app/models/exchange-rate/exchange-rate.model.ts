export interface ExchangeRate {
  exchangeRate: number;
  fromSymbol: string;
  toSymbol: string;
  lastUpdatedAt: string;
  success: boolean;
  rateLimitExceeded: boolean;
}

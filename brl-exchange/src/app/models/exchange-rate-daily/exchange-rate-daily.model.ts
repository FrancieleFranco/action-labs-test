export interface DailyRate {
  open: number;
  high: number;
  low: number;
  close: number;
  date: string;
  closeDiff?: number;
}

export interface DailyRatesResponse {
  success: boolean;
  from: string;
  to: string;
  lastUpdatedAt: string;
  data: DailyRate[];

}

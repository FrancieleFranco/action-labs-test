import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ExchangeRate } from '../models/exchange-rate/exchange-rate.model';
import {
  DailyRate,
  DailyRatesResponse,
} from '../models/exchange-rate-daily/exchange-rate-daily.model';

@Injectable({
  providedIn: 'root',
})
export class ExchangeRateService {
  private apiKey = 'RVZG0GHEV2KORLNA';

  private currentBaseUrl =
    'https://api-brl-exchange.actionlabs.com.br/api/1.0/open/currentExchangeRate';

  private dailyBaseUrl =
    'https://api-brl-exchange.actionlabs.com.br/api/1.0/open/dailyExchangeRate';

  constructor(private http: HttpClient) {}

  getCurrentRate(from: string, to: string): Observable<ExchangeRate> {
    const params = new HttpParams()
      .set('apiKey', this.apiKey)
      .set('from_symbol', from.toUpperCase())
      .set('to_symbol', to.toUpperCase());

    return this.http.get<ExchangeRate>(this.currentBaseUrl, { params });
  }

  getDailyRates(from: string, to: string): Observable<DailyRatesResponse> {
    const params = new HttpParams()
      .set('apiKey', this.apiKey)
      .set('from_symbol', from)
      .set('to_symbol', to);

    return this.http.get<DailyRatesResponse>(this.dailyBaseUrl, { params });
  }
}

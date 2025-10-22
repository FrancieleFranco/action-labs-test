import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import {
  DailyRate,
  DailyRatesResponse,
} from 'src/app/models/exchange-rate-daily/exchange-rate-daily.model';
import { ExchangeRate } from 'src/app/models/exchange-rate/exchange-rate.model';
import { ExchangeRateService } from 'src/app/service/exchange.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent {
  showCurrent = false;
  showHistory = false;
  currency: string = '';

  dailyRates: DailyRate[] = [];

  currentRate?: ExchangeRate;
  historyRates: DailyRate[] = [];
  error?: string;

  constructor(private exchangeService: ExchangeRateService) {}

  onExchange() {
    this.showCurrent = false;
    this.showHistory = false;
    this.error = undefined;

    this.exchangeService.getCurrentRate(this.currency, 'BRL').subscribe({
      next: (data) => {
        this.currentRate = data;
        this.showCurrent = true;
        console.log('ola', data);
      },
      error: (err) => (this.error = 'Erro ao buscar taxa atual'),
    });
  }

  toggleHistory() {
    if (!this.showHistory && this.currentRate) {
      this.fetchHistory();
    } else {
      this.showHistory = !this.showHistory;
    }
  }

  historyArray: DailyRate[] = [];

  fetchHistory() {
    if (!this.currency) return;

    console.log('Buscando histórico...');
    this.exchangeService.getDailyRates(this.currency, 'BRL').subscribe({
      next: (response) => {
        console.log('Histórico recebido:', response);

        const rates = response.data;

        for (let i = 0; i < rates.length; i++) {
          if (i === 0) {
            rates[i].closeDiff = 0;
          } else {
            const prevClose = rates[i - 1].close;
            const diff = ((rates[i].close - prevClose) / prevClose) * 100;
            rates[i].closeDiff = +diff.toFixed(2);
          }
        }

        this.historyArray = response.data;
        this.showHistory = true;
      },
      error: (err) => {
        console.error('Erro ao buscar histórico:', err);
      },
    });
  }
}

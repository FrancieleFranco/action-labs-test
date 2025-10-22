import { Component, EventEmitter, Input, Output } from '@angular/core';
import { DailyRate } from 'src/app/models/exchange-rate-daily/exchange-rate-daily.model';
import { ExchangeRate } from 'src/app/models/exchange-rate/exchange-rate.model';

@Component({
  selector: 'app-card-current',
  templateUrl: './card-current.component.html',
  styleUrls: ['./card-current.component.scss'],
})
export class CardCurrentComponent {
  @Input() exchangeRate!: ExchangeRate; // recebe dados da API

  @Output() toggleHistoryEvent = new EventEmitter<void>();

  showHistory: boolean = false;

  onToggleClick() {
    this.toggleHistoryEvent.emit();
  }
}

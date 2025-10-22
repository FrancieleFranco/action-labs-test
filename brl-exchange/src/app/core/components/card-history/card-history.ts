import { Component, Input } from '@angular/core';
import { DailyRate } from 'src/app/models/exchange-rate-daily/exchange-rate-daily.model';

@Component({
  selector: 'app-card-history',
  templateUrl: './card-history.html',
  styleUrls: ['./card-history.scss']
})
export class CardHistoryComponent {
   @Input() historyArray: DailyRate[] = [];
}

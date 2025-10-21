import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  showCurrent = false;
  showHistory = false;
  currency: string = '';

  @Input() type: 'button' | 'submit' = 'button';
  @Output() clicked = new EventEmitter<void>();
  onClick() {
    this.clicked.emit();
  }

  onExchange() {
    this.showCurrent = true;
  }

  toggleHistory() {
    this.showHistory = !this.showHistory;
  }
}

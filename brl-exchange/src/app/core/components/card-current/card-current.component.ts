import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-card-current',
  templateUrl: './card-current.component.html',
  styleUrls: ['./card-current.component.scss']
})
export class CardCurrentComponent {
    @Output() toggleHistoryEvent = new EventEmitter<void>();

  onToggleClick() {
    this.toggleHistoryEvent.emit();
  }
}

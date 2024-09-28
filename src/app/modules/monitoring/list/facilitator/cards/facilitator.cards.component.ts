import {Component, EventEmitter, Input, Output} from '@angular/core';
import {PageEvent} from "@angular/material/paginator";

@Component({
  selector: 'app-facilitator-cards',
  templateUrl: './facilitator.cards.component.html',
})
export class FacilitatorCardsComponent {
  @Input() facilitatorList: any[] = [];
  @Input() totalPages: number = 0;
  @Input() totalElements: number = 0;
  @Input() firstPage: boolean = false;
  @Input() lastPage: boolean = false;
  @Input() currentPage: number = 1;
  @Input() pageSize: number = 10;
  @Input() searchQuery: string = '';
  @Output() pageChange: EventEmitter<PageEvent> = new EventEmitter<PageEvent>();

  onPageChange(event: PageEvent): void {
    this.pageChange.emit(event);
  }
}

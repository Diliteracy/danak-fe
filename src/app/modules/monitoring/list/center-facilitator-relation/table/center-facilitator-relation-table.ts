import {Component, EventEmitter, Input, Output} from '@angular/core';
import {PageEvent} from "@angular/material/paginator";

@Component({
  selector: 'app-center-facilitator-relation-table',
  templateUrl: './center-facilitator-relation-table.html',
})
export class CenterFacilitatorRelationTable {
  @Input() centerFacilitatorRelationList: any[] = [];
  @Input() totalPages: number = 0;
  @Input() totalElements: number = 0;
  @Input() firstPage: boolean = false;
  @Input() lastPage: boolean = false;
  @Input() currentPage: number = 0;
  @Input() pageSize: number = 10;
  @Output() pageChange: EventEmitter<PageEvent> = new EventEmitter<PageEvent>();
  @Output() facilitatorCenterDeleteConfirm: EventEmitter<string> = new EventEmitter<string>();

  archiveModalVisible = false;
  currentRelationId: any;

  onPageChange(event: PageEvent): void {
    this.pageChange.emit(event);
  }

  handleFacilitatorCenterDeleteConfirm() {
    this.facilitatorCenterDeleteConfirm.emit(this.currentRelationId)
    this.archiveModalVisible = false;
  }

  openFacilitatorCenterDeleteModal(relationId: any) {
    this.currentRelationId = relationId;
    this.archiveModalVisible = true;
  }
}

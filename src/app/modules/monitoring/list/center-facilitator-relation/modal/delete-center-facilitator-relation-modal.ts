import {Component, EventEmitter, Input, Output} from '@angular/core';

@Component({
  selector: 'app-delete-facilitator-center-relation-modal',
  templateUrl: './delete-center-facilitator-relation-modal.html',
  styleUrl: './delete-center-facilitator-relation-modal.css'
})
export class DeleteFacilitatorCenterRelationModalComponent {
  @Input() isVisible = false;
  @Output() close = new EventEmitter<void>();
  @Output() confirm = new EventEmitter<void>();

  closeModal() {
    this.isVisible = false;
    this.close.emit();
  }

  onOk() {
    this.confirm.emit();
    this.closeModal();
  }

}

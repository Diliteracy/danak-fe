import {Component, EventEmitter, Input, Output} from '@angular/core';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-archive-user-modal',
  templateUrl: './archive-user-modal.component.html',
  styleUrl: './archive-user-modal.component.css'
})
export class ArchiveUserModalComponent {
  @Input() isVisible = false;
  @Output() close = new EventEmitter<void>();
  @Output() confirm = new EventEmitter<void>();
  @Output() confirmRestore = new EventEmitter<void>();
  @Input() restoreMode: boolean = false;

  closeModal() {
    this.isVisible = false;
    this.close.emit();
  }

  onOk() {
    if (this.restoreMode) this.confirmRestore.emit();
    else this.confirm.emit();
    this.closeModal();
  }

}

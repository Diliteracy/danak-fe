import {Component, Input, Output, EventEmitter} from '@angular/core';

@Component({
  selector: 'app-tablet-assign-center-modal',
  templateUrl: './tablet-assign-center-modal.component.html',
  styleUrls: ['./tablet-assign-center-modal.component.css']
})
export class TabletAssignCenterModalComponent {
  @Input() isVisible = false;
  @Output() close = new EventEmitter<void>();
  @Output() confirm = new EventEmitter<string | null>();
  @Input() options!: any[];
  @Input() tabletId: any = null;
  submitPressed: boolean = false;
  clearOption: boolean = false;
  @Input() selectedOption: string | null = '';

  closeModal() {
    this.isVisible = false;
    this.close.emit();
    this.selectedOption = '';
    this.submitPressed = false;
  }

  onOk() {
    this.submitPressed = true;
    let emitValue = null;
    if (this.clearOption) {
      this.clearOption = false;  // Reset clearOption here
    } else if (this.selectedOption && this.selectedOption !== '') {
      emitValue = this.selectedOption;
    }
    this.confirm.emit(emitValue);
    this.selectedOption = '';
    this.submitPressed = false;
    this.closeModal();
  }

}

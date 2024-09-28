import {Component, Input, Output, EventEmitter} from '@angular/core';

@Component({
  selector: 'app-tablet-assign-identifier-modal',
  templateUrl: './tablet-assign-internal-identifier-modal.component.html',
  styleUrls: ['./tablet-assign-internal-identifier-modal.component.css']
})
export class TabletAssignInternalIdentifierModalComponent {
  @Input() isVisible = false;
  @Output() close = new EventEmitter<void>();
  @Output() confirm = new EventEmitter<string | null>();
  @Input() tabletId: any = null;

  @Input() inputString!: string | null;
  submitPressed: boolean = false;
  clearOption: boolean = false;

  closeModal() {
    this.isVisible = false;
    this.close.emit();
    this.inputString = '';
    this.submitPressed = false;
  }

  onOk() {
    this.submitPressed = true;
    let emitValue = null;
    if (this.clearOption) {
      this.clearOption = false;  // Reset clearOption here
    } else if (this.inputString && this.inputString.trim() !== '') {
      emitValue = this.inputString.trim();
    }
    this.confirm.emit(emitValue);
    this.inputString = '';
    this.submitPressed = false;
    this.closeModal();
  }

}

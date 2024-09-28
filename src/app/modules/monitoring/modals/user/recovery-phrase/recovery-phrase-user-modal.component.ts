import {Component, Input, Output, EventEmitter} from '@angular/core';

@Component({
  selector: 'app-recovery-phrase-user-modal',
  templateUrl: './recovery-phrase-user-modal.component.html',
  styleUrls: ['./recovery-phrase-user-modal.component.css']
})
export class RecoveryPhraseUserModalComponent {
  @Input() isVisible = false;
  @Output() close = new EventEmitter<void>();
  @Output() confirm = new EventEmitter<string | null>();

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
      this.resetState(emitValue);
    } else if (this.inputString && this.inputString.trim() !== '') {
      emitValue = this.inputString.trim();
      this.resetState(emitValue);
    }
  }

  private resetState(emitValue: any) {
    this.confirm.emit(emitValue);
    this.inputString = '';
    this.submitPressed = false;
    this.isVisible = false;
  }

}

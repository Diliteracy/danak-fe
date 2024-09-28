import {Component, EventEmitter, Input, Output} from '@angular/core';

import {PageEvent} from "@angular/material/paginator";
import { BehaviorSubject } from "rxjs";

type Tabs =
  | 'kt_table_widget_6_tab_1'
  | 'kt_table_widget_6_tab_2'
  | 'kt_table_widget_6_tab_3';

@Component({
  selector: 'app-tables-user',
  templateUrl: './table-user.component.html',
})
export class TableUserComponent {
  @Input() userList: any[] = [];
  centers: any;
  tablets: any;
  @Input() totalPages: number = 0;
  @Input() totalElements: number = 0;
  @Input() firstPage: boolean = false;
  @Input() lastPage: boolean = false;
  @Input() currentPage: number = 1;
  @Input() pageSize: number = 10;
  @Input() searchQuery: string = '';
  @Output() pageChange: EventEmitter<PageEvent> = new EventEmitter<PageEvent>();
  @Output() archiveUserConfirm: EventEmitter<string> = new EventEmitter<string>();
  @Output() restoreUserConfirm: EventEmitter<string> = new EventEmitter<string>();
  @Output() recoveryPhraseUserConfirm: EventEmitter<{ userId: string, inputString: any }> = new EventEmitter<{ userId: string, inputString: any }>();
  archiveModalVisible = false;
  recoveryModalVisible = false;
  private lastPageEvent: PageEvent;
  activeTab: Tabs = 'kt_table_widget_6_tab_1';
  currentUserId: any;
  restoreMode = false;
  currentRecoveryPhrase: string | null;
  searchText = new BehaviorSubject<string>("");
  searchLoadCompleted: boolean;

  setTab(tab: Tabs) {
    this.activeTab = tab;
  }

  activeClass(tab: Tabs) {
    return tab === this.activeTab ? 'show active' : '';
  }

  onPageChange(event: PageEvent): void {
    this.lastPageEvent = event;
    this.pageChange.emit(event);
  }

  openUserArchiveModal(userId: any) {
    this.currentUserId = userId;
    this.restoreMode = false;
    this.archiveModalVisible = true;
  }


  openUserRestoreModal(userId: any) {
    this.currentUserId = userId;
    this.restoreMode = true;
    this.archiveModalVisible = true;
  }

  openUserRecoveryPhraseModal(userId: any) {
    this.currentUserId = userId;
    this.recoveryModalVisible = true;
  }

  handleRecoveryUserConfirm(inputString:any) {
    this.recoveryPhraseUserConfirm.emit({
      userId:this.currentUserId,
      inputString: inputString
    });
    this.resetState();
  }


  handleArchiveUserConfirm() {
    this.archiveUserConfirm.emit(this.currentUserId)
    this.resetState();
  }


  handleRestoreUserConfirm() {
    this.restoreUserConfirm.emit(this.currentUserId)
    this.resetState();
  }

  private resetState() {
    this.currentUserId = null;
    this.archiveModalVisible = false;
    this.recoveryModalVisible = false;
  }

  updateSearchText(input: string) {
    this.currentPage = 0;
    this.searchLoadCompleted = false;
    this.searchText.next(input);
    this.searchQuery = input;
    this.userList = [];
    this.loadItems();
    this.cdr.detectChanges();
    setTimeout(() => {
      this.searchLoadCompleted = true;
      this.cdr.detectChanges();
    }, 1300);
  }

  resetSearchText() {

  }
}

import {ChangeDetectorRef, Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { KTHelpers } from 'src/app/_metronic/kt';
import {PageEvent} from "@angular/material/paginator";

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
})
export class SearchComponent implements OnInit {
  showLoading: boolean = false;
  @Output() searchText = new BehaviorSubject<string>('');
  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    KTHelpers.menuReinitialization()
  }

  updateSearchText(input: string) {
    this.showLoading = true;
    this.searchText.next(input);
    this.cdr.detectChanges();
    if (input && input.length > 2) {
      KTHelpers.menuReinitialization();
    }
    setTimeout(() => {
      this.showLoading = false;
      this.cdr.detectChanges();
    }, 1300);
  }

  resetSearchText() {
    this.searchText.next('');
    this.cdr.detectChanges();
  }
}

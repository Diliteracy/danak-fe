import { ChangeDetectorRef, Component, Input, OnInit } from "@angular/core";
import { BehaviorSubject, Observable, of } from "rxjs";
import { catchError, finalize, map } from "rxjs/operators";
import { ProgressService } from "../service/progress.service";
import { CenterService } from "../../center/service/center.service";
import { TabletService } from "../../tablet/service/tablet.service";
import { ApplyData } from "../filter-dropdown-menu/apply.data";
import { PageEvent } from "@angular/material/paginator";

@Component({
  selector: "app-table-progress",
  templateUrl: "./table-progress.component.html",
  styleUrls: ["./table-progress.component.css"]
})
export class TableProgressComponent implements OnInit {
  progressList: any[] = [];
  centers: any;
  tablets: any;

  totalPages: number = 0;
  totalElements: number = 0;
  firstPage: boolean = false;
  lastPage: boolean = false;
  currentPage: number = 0;
  pageSize: number = 10;
  searchQuery: string = "";
  isLoading$: Observable<boolean>;
  isLoadingSubject: BehaviorSubject<boolean>;
  isLoadingMore: boolean = false;
  initialLoadCompleted: boolean = false;
  searchLoadCompleted: boolean = false;
  searchText = new BehaviorSubject<string>("");
  onlyArchive: boolean;
  onlyRegister!: boolean;
  hasRecoveryPhrase!: boolean;
  hasDescription!: boolean;
  selectedCenter: any;
  selectedTablet: any;
  selectedSort: any;

  constructor(private progressService: ProgressService,
              private centerService: CenterService,
              private tabletService: TabletService,
              private cdr: ChangeDetectorRef) {
    this.isLoadingSubject = new BehaviorSubject<boolean>(false);
    this.isLoading$ = this.isLoadingSubject.asObservable();
  }

  ngOnInit(): void {
    this.loadItems();
  }


  loadItems(): void {
    this.progressList = [];
    this.progressService.fetchProgress(this.currentPage, this.pageSize, this.searchQuery, 30,
      this.onlyArchive,
      this.onlyRegister,
      this.hasRecoveryPhrase,
      this.hasDescription,
      this.selectedCenter,
      this.selectedTablet,
      this.selectedSort)
      .pipe(
        map(res => {
          this.totalPages = res.totalPages;
          this.totalElements = res.totalElements;
          this.pageSize = res.size;
          this.currentPage = res.number;
          this.firstPage = res.first;
          this.lastPage = res.last;
          let index = this.currentPage * this.pageSize;
          this.progressList = res.content?.map((item: any) => {
            return { ...item, index: ++index };
          });

          this.initialLoadCompleted = true; // Set flag to true after initial load
        }),
        catchError((err) => {
          console.error("err", err);
          return of(undefined);
        }),
        finalize(() => {
          this.isLoadingMore = false;
          this.searchLoadCompleted = true;
          this.isLoadingSubject.next(false);
          this.cdr.detectChanges();
        })
      )
      .subscribe();
    this.centerService.fetchCenterList(this.currentPage, 9999999, "")
      .pipe(
        map(res => {
          this.centers = res.content;
        }),
        catchError((err) => {
          console.error("err", err);
          return of(undefined);
        }),
        finalize(() => {
        })
      )
      .subscribe();
    this.tabletService.fetchTablets(undefined, "true",
      1, 9999999)
      .pipe(
        map(res => {
          this.tablets = res.content;
        }),
        catchError((err) => {
          console.error("err", err);
          return of(undefined);
        }),
        finalize(() => {
        })
      )
      .subscribe();
  }

  loadMoreItems(): void {
    this.isLoadingMore = true;
    if (!this.lastPage) {
      this.currentPage++;
      this.loadItems();
    }
  }

// Method to calculate the sum of lastChange values
  getLastChangeSum(userActivities: any[]): number {
    return userActivities.reduce((sum, activity) => sum + (activity.lastChange || 0), 0);
  }

  // Method to get the appropriate class and formatted value
  getLastChangeSumDisplay(userActivities: any[]): { value: string, class: string } {
    const sum = this.getLastChangeSum(userActivities);
    const value = sum > 0 ? `+${sum}` : `${sum}`;
    const className = sum > 0 ? "text-primary" : sum < 0 ? "text-danger" : "text-gray-900";
    return { value, class: className };
  }

  updateSearchText(input: string) {
    this.currentPage = 0;
    this.searchLoadCompleted = false;
    this.searchText.next(input);
    this.searchQuery = input;
    this.progressList = [];
    this.loadItems();
    this.cdr.detectChanges();
    setTimeout(() => {
      this.searchLoadCompleted = true;
      this.cdr.detectChanges();
    }, 1300);
  }

  resetSearchText() {
    this.currentPage = 0;
    this.progressList = [];
    this.searchQuery = "";
    this.initialLoadCompleted = false;
    this.searchLoadCompleted = false;
    this.isLoadingMore = true;
    this.isLoadingSubject.next(true);
    this.searchText.next("");
    this.loadItems();
    this.cdr.detectChanges();
  }

  onApply(data: ApplyData) {
    this.currentPage = 0;
    this.progressList = [];
    this.onlyArchive = data.onlyArchive;
    this.onlyRegister = data.onlyRegister;
    this.hasRecoveryPhrase = data.hasRecoveryPhrase;
    this.hasDescription = data.hasDescription;
    this.selectedCenter = data.selectedCenter;
    this.selectedTablet = data.selectedTablet;
    this.selectedSort = data.selectedSort;
    this.loadItems();
  }

  onPageChange(event: PageEvent): void {
    this.pageSize = event.pageSize;
    this.currentPage = event.pageIndex + 1;
    this.loadItems();
  }
}

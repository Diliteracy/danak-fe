import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {BehaviorSubject, Observable, of} from "rxjs";
import {CenterService} from "./service/center.service";
import {PageEvent} from "@angular/material/paginator";
import {catchError, finalize, map} from "rxjs/operators";

@Component({
  selector: 'app-center',
  templateUrl: './center.component.html',
  styleUrl: './center.component.scss'
})
export class CenterComponent implements OnInit {
  centerList: any[] = [];
  totalPages: number = 0;
  totalElements: number = 0;
  firstPage: boolean = false;
  lastPage: boolean = false;
  currentPage: number = 1;
  pageSize: number = 10;
  searchQuery: string = '';
  isLoading$: Observable<boolean>;
  isLoadingSubject: BehaviorSubject<boolean>;

  constructor(
    private centerService: CenterService,
    private cdr: ChangeDetectorRef
  ) {
    this.isLoadingSubject = new BehaviorSubject<boolean>(true);
    this.isLoading$ = this.isLoadingSubject.asObservable();
  }

  ngOnInit(): void {
    this.fetchData();
  }

  onPageChange(event: PageEvent): void {
    this.pageSize = event.pageSize;
    this.currentPage = event.pageIndex + 1;
    this.fetchData();
  }

  private fetchData() {
    this.isLoadingSubject.next(true)
    this.centerService.fetchCenterList(this.currentPage, this.pageSize, this.searchQuery)
      .pipe(
        map(res => {
          this.totalPages = res.totalPages;
          this.totalElements = res.totalElements;
          this.pageSize = res.size;
          this.centerList = res.content;
          this.currentPage = res.pageable.pageNumber;
          this.firstPage = res.first;
          this.lastPage = res.last;
        }),
        catchError((err) => {
          console.error('err', err);
          return of(undefined);
        }),
        finalize(() => {
          this.isLoadingSubject.next(false)
          this.cdr.detectChanges()
        })
      )
      .subscribe();


  }
}

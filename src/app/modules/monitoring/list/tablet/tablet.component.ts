import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {BehaviorSubject, Observable, of} from "rxjs";
import {catchError, finalize, map} from "rxjs/operators";
import {PageEvent} from "@angular/material/paginator";
import {TabletService} from "./service/tablet.service";

@Component({
  selector: 'app-tablet',
  templateUrl: './tablet.component.html',
  styleUrl: './tablet.component.scss'
})
export class TabletComponent implements OnInit{
  tabletList: any[] = [];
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
    private tabletService:TabletService,
    private cdr: ChangeDetectorRef
  ) {
    this.isLoadingSubject = new BehaviorSubject<boolean>(false);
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
    this.tabletService.fetchTablets(undefined, undefined, this.currentPage, this.pageSize, this.searchQuery)
      .pipe(
        map(res => {
          this.totalPages = res.totalPages;
          this.totalElements = res.totalElements;
          this.pageSize = res.size;
          this.tabletList = res.content;
          this.currentPage = res.number;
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

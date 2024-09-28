import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {BehaviorSubject, Observable, of} from "rxjs";
import {PageEvent} from "@angular/material/paginator";
import {catchError, finalize, map} from "rxjs/operators";
import {FacilitatorService} from "./service/facilitator.service";

@Component({
  selector: 'app-facilitator',
  templateUrl: './facilitator.component.html',
  styleUrl: './facilitator.component.scss'
})
export class FacilitatorComponent implements OnInit{
  facilitatorList: any[] = [];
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
    private facilitatorService:FacilitatorService,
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
    this.facilitatorService.fetchFacilitators(undefined, undefined, this.currentPage, this.pageSize, this.searchQuery)
      .pipe(
        map(res => {
          this.totalPages = res.totalPages;
          this.totalElements = res.totalElements;
          this.pageSize = res.size;
          this.facilitatorList = res.content;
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

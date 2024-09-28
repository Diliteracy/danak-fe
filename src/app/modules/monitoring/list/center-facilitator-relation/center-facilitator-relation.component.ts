import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {MonitoringModule} from "../../monitoring.module";
import {BehaviorSubject, Observable, of} from "rxjs";
import {CenterFacilitatorService} from "./service/center-facilitator.service";
import {PageEvent} from "@angular/material/paginator";
import {catchError, finalize, map} from "rxjs/operators";
import {ToastrService} from "ngx-toastr";

@Component({
  selector: 'app-center-facilitator-relation',
  templateUrl: './center-facilitator-relation.component.html',
  styleUrl: './center-facilitator-relation.component.scss'
})
export class CenterFacilitatorRelationComponent implements OnInit{
  centerFacilitatorRelationList: any[] = [];
  totalPages: number = 0;
  totalElements: number = 0;
  firstPage: boolean = false;
  lastPage: boolean = false;
  currentPage: number = 0;
  pageSize: number = 10;
  searchQuery: string = '';
  isLoading$: Observable<boolean>;
  isLoadingSubject: BehaviorSubject<boolean>;
  private lastPageEvent: PageEvent;

  constructor(
    private relationListService: CenterFacilitatorService,
    private toastr:ToastrService,
    private cdr: ChangeDetectorRef
  ) {
    this.isLoadingSubject = new BehaviorSubject<boolean>(false);
    this.isLoading$ = this.isLoadingSubject.asObservable();
  }

  ngOnInit(): void {
    this.fetchData();
  }

  onPageChange(event: PageEvent): void {
    this.lastPageEvent = event;
    this.pageSize = event.pageSize;
    this.currentPage = event.pageIndex;
    this.fetchData();
  }
  private fetchData() {
    this.relationListService.fetchCenterDonors(this.currentPage, this.pageSize)
      .pipe(
        map(res => {
          this.totalPages = res.totalPages;
          this.totalElements = res.totalElements;
          this.pageSize = res.size;
          this.centerFacilitatorRelationList = res.content;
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

  onFacilitatorCenterDeleteConfirm(relationId: string) {
    this.relationListService.deleteRelation(relationId).pipe(
      map(res => {
        this.toastr.success('آرشیو کودک انجام شد!', 'عملیات موفق');
        return res;
      }),
      catchError((err) => {
        // Handle the error if any
        this.toastr.error('مشکلی در ذخیره سرور به وجود آمد، دوباره تلاش کنید.', 'خطا!');
        return of(undefined);
      }),
      finalize(() => {
        this.onPageChange(this.lastPageEvent)
      })
    ).subscribe();
  }
}

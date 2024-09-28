import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from "@angular/router";
import {BehaviorSubject, of} from "rxjs";
import {catchError, finalize, map} from "rxjs/operators";
import {FacilitatorDetailService} from "./service/facilitator-detail.service";
import {ToastrService} from "ngx-toastr";

@Component({
  templateUrl: './facilitator-detail.component.html',
  styleUrl: './facilitator-detail.component.scss'
})
export class FacilitatorDetailComponent implements OnInit{
  facilitatorId: any;
  isLoadingSubject: BehaviorSubject<boolean>;
  response: any = null;
  isLoadingWatchList: BehaviorSubject<boolean>;
  archiveModalVisible = false;
  restoreMode = false;
  constructor(private route: ActivatedRoute,
              private facilitatorDetailService: FacilitatorDetailService,
              private toastr: ToastrService) {
    this.isLoadingSubject = new BehaviorSubject<boolean>(true);
    this.isLoadingWatchList = new BehaviorSubject<boolean>(false);
  }

  ngOnInit(): void {
    // Get the query parameters
    this.route.queryParams.subscribe(params => {
      this.facilitatorId = params['id'];
      if (this.facilitatorId) {
        this.isLoadingSubject.next(true)
        this.fetchFacilitatorDetail();
      }
    });
  }

  private fetchFacilitatorDetail() {
    this.facilitatorDetailService.fetchFacilitatorDetails(this.facilitatorId)
      .pipe(
        map(res => {
          this.response = res;
        }),
        catchError((err) => {
          return of(undefined);
        }),
        finalize(() => {
          this.isLoadingSubject.next(false)
        })
      )
      .subscribe();
  }

  getGroupsLength(groups: any) {
    if (groups)return groups.length;
    return 0;
  }

  addToWatchList() {
    this.isLoadingWatchList.next(true)
    this.facilitatorDetailService.addToWatchList(this.facilitatorId)
      .pipe(
        map(res => {
          this.toastr.success('تسهیلگر/مدیر به لیست تحت نظر ها اضافه شد!', 'عملیات موفق');
        }),
        catchError((err) => {
          this.toastr.error('مشکلی در ذخیره سرور به وجود آمد، دوباره تلاش کنید.', 'خطا!');
          return of(undefined);
        }),
        finalize(() => {
          this.isLoadingWatchList.next(false)
          this.facilitatorDetailService.removeFacilitatorDetails(this.facilitatorId)
          this.fetchFacilitatorDetail()
        })
      ).subscribe();
  }

  removeFromWatchList() {
    this.isLoadingWatchList.next(true)
    this.facilitatorDetailService.deleteFromWatchList(this.facilitatorId)
      .pipe(
        map(res => {
          this.toastr.success('تسهیلگر/مدیر از لیست تحت نظر ها حذف شد!', 'عملیات موفق');
        }),
        catchError((err) => {
          this.toastr.error('مشکلی در ذخیره سرور به وجود آمد، دوباره تلاش کنید.', 'خطا!');
          return of(undefined);
        }),
        finalize(() => {
          this.isLoadingWatchList.next(false)
          this.facilitatorDetailService.removeFacilitatorDetails(this.facilitatorId)
          this.fetchFacilitatorDetail()
        })
      )
      .subscribe();
  }

  openFacilitatorRestoreModal() {
    this.restoreMode = true;
    this.archiveModalVisible = true;
  }

  openFacilitatorArchiveModal() {
    this.restoreMode = false;
    this.archiveModalVisible = true;
  }

  handleArchiveCenterConfirm() {
    this.facilitatorDetailService.archiveFacilitator(this.facilitatorId)
      .pipe(
        map(res => {
          this.toastr.success('آرشیو تسهیلگر/مدیر انجام شد!', 'عملیات موفق');
          return res;
        }),
        catchError((err) => {
          // Handle the error if any
          this.toastr.error('مشکلی در ذخیره سرور به وجود آمد، دوباره تلاش کنید.', 'خطا!');
          return of(undefined);
        }),
        finalize(() => {
          this.facilitatorDetailService.removeFacilitatorDetails(this.facilitatorId)
          this.fetchFacilitatorDetail()
        })
      ).subscribe();
  }

  handleRestoreCenterConfirm() {
    this.facilitatorDetailService.restoreFacilitator(this.facilitatorId)
      .pipe(
        map(res => {
          this.toastr.success('بازگردانی تسهیلگر/مدیر انجام شد!', 'عملیات موفق');
          return res;
        }),
        catchError((err) => {
          // Handle the error if any
          this.toastr.error('مشکلی در ذخیره سرور به وجود آمد، دوباره تلاش کنید.', 'خطا!');
          return of(undefined);
        }),
        finalize(() => {
          this.facilitatorDetailService.removeFacilitatorDetails(this.facilitatorId)
          this.fetchFacilitatorDetail()
        })
      ).subscribe();
  }
}

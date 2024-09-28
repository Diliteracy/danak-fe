import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from "@angular/router";
import {catchError, finalize, map} from "rxjs/operators";
import {BehaviorSubject, of} from "rxjs";
import {CenterDetailService} from "./service/center-detail.service";
import {ToastrService} from "ngx-toastr";

@Component({
  selector: 'app-user-progress-detail',
  templateUrl: './center-detail.component.html',
  styleUrl: './center-detail.component.scss'
})
export class CenterDetailComponent implements OnInit {
  centerId: string;
  isLoadingSubject: BehaviorSubject<boolean>;
  isLoadingWatchList: BehaviorSubject<boolean>;
  response: any = null;
  restoreMode = false;
  archiveModalVisible = false;
  constructor(private route: ActivatedRoute,
              private centerDetailService: CenterDetailService,
              private toastr:ToastrService) {
    this.isLoadingSubject = new BehaviorSubject<boolean>(true);
    this.isLoadingWatchList = new BehaviorSubject<boolean>(false);
  }

  ngOnInit(): void {
    // Get the query parameters
    this.route.queryParams.subscribe(params => {
      this.centerId = params['id'];
      if (this.centerId) {
        this.isLoadingSubject.next(true)
        this.fetchCenterDetails();
      }
    });
  }

  private fetchCenterDetails() {
    this.centerDetailService.fetchCenterDetails(this.centerId)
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

  lastActivityTimeStamp(response: any) {
    if (response.childrens.length === 0) {
      if (response.updateTimeStamp) return response.updateTimeStamp;
      if (response.createTimeStamp) return response.createTimeStamp;
    }
    let maxIdChildren = response.childrens[0];

    for (let i = 1; i < response.childrens.length; i++) {
      if (response.childrens[i].id > maxIdChildren.id) {
        maxIdChildren = response.childrens[i];
      }
    }
    if (maxIdChildren.updateTimeStamp) return maxIdChildren.updateTimeStamp;
    if (maxIdChildren.createTimeStamp) return maxIdChildren.createTimeStamp;
  }

  removeFromWatchList() {
    this.isLoadingWatchList.next(true)
    this.centerDetailService.deleteFromWatchList(this.centerId)
      .pipe(
        map(res => {
          this.toastr.success('مرکز از لیست تحت نظر ها حذف شد!', 'عملیات موفق');
        }),
        catchError((err) => {
          this.toastr.error('مشکلی در ذخیره سرور به وجود آمد، دوباره تلاش کنید.', 'خطا!');
          return of(undefined);
        }),
        finalize(() => {
          this.isLoadingWatchList.next(false)
          this.centerDetailService.removeCenterDetails(this.centerId)
          this.fetchCenterDetails()
        })
      )
      .subscribe();
  }
  addToWatchList() {
    this.isLoadingWatchList.next(true)
    this.centerDetailService.addToWatchList(this.centerId)
      .pipe(
        map(res => {
          this.toastr.success('مرکز به لیست تحت نظر ها اضافه شد!', 'عملیات موفق');
        }),
        catchError((err) => {
          this.toastr.error('مشکلی در ذخیره سرور به وجود آمد، دوباره تلاش کنید.', 'خطا!');
          return of(undefined);
        }),
        finalize(() => {
          this.isLoadingWatchList.next(false)
          this.centerDetailService.removeCenterDetails(this.centerId)
          this.fetchCenterDetails()
        })
      ).subscribe();
  }

  handleArchiveCenterConfirm() {
    this.centerDetailService.archiveCenter(this.centerId)
      .pipe(
        map(res => {
          this.toastr.success('آرشیو مرکز انجام شد!', 'عملیات موفق');
          return res;
        }),
        catchError((err) => {
          // Handle the error if any
          this.toastr.error('مشکلی در ذخیره سرور به وجود آمد، دوباره تلاش کنید.', 'خطا!');
          return of(undefined);
        }),
        finalize(() => {
          this.centerDetailService.removeCenterDetails(this.centerId)
          this.fetchCenterDetails()
        })
      ).subscribe();
  }


  handleRestoreCenterConfirm() {
    this.centerDetailService.restoreCenter(this.centerId)
      .pipe(
        map(res => {
          this.toastr.success('بازگردانی مرکز انجام شد!', 'عملیات موفق');
          return res;
        }),
        catchError((err) => {
          this.toastr.error('مشکلی در ذخیره سرور به وجود آمد، دوباره تلاش کنید.', 'خطا!');
          return of(undefined);
        }),
        finalize(() => {
          this.centerDetailService.removeCenterDetails(this.centerId)
          this.fetchCenterDetails()
        })
      ).subscribe();
  }

  openCenterArchiveModal() {
    this.restoreMode = false;
    this.archiveModalVisible = true;
  }

  openCenterRestoreModal() {
    this.restoreMode = true;
    this.archiveModalVisible = true;
  }
}

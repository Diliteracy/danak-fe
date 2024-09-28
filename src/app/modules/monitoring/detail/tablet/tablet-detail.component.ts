import {Component, Input, OnInit} from '@angular/core';
import {ActivatedRoute} from "@angular/router";
import {BehaviorSubject, of} from "rxjs";
import {catchError, finalize, map} from "rxjs/operators";
import {TabletDetailService} from "./service/tablet-detail.service";
import {ToastrService} from "ngx-toastr";
import {TabletService} from "../../list/tablet/service/tablet.service";
import {CenterService} from "../../list/center/service/center.service";

@Component({
  selector: 'app-user-progress-detail',
  templateUrl: './tablet-detail.component.html',
  styleUrl: './tablet-detail.component.scss'
})
export class TabletDetailComponent implements OnInit {
  tabletId: string;
  @Input() centerList: any[] = [];
  isLoadingSubject: BehaviorSubject<boolean>;
  isLoadingWatchList: BehaviorSubject<boolean>;
  response: any = null; // Initialize response as an empty object
  restoreMode = false;
  archiveModalVisible = false;
  protected currentCenter: string | null;
  currentIdentifier: string | null;
  isCenterModalVisible = false;
  isIdentifierModalVisible = false;

  constructor(private route: ActivatedRoute,
              private tabletDetailService: TabletDetailService,
              private tabletService:TabletService,
              private centerService:CenterService,
              private toastr: ToastrService) {
    this.isLoadingSubject = new BehaviorSubject<boolean>(true);
    this.isLoadingWatchList = new BehaviorSubject<boolean>(false);
  }

  ngOnInit(): void {
    // Get the query parameters
    this.route.queryParams.subscribe(params => {
      this.tabletId = params['id'];
      if (this.tabletId) {
        this.isLoadingSubject.next(true)
        this.fetchTabletDetail(this.tabletId);
      }
    });

    this.centerService.fetchCenterList(1, 1000, '').pipe(
      map(res => {
        this.centerList = res.content.map((center: any) => ({
          ...center,
          displayName: `${center.name} - ${center.city}`
        }));
      }),
      catchError((err) => {
        console.error('err', err);
        return of(undefined);
      })
    ).subscribe();
  }

  private fetchTabletDetail(tabletId:any) {
    this.tabletDetailService.fetchTabletDetails(tabletId)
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

  findAddress(center: any) {
    if (!center)return "آدرس نامشخص";
    return center.city + ' ' + center.country;
  }

  findCenterName(center: any) {
    if (!center)return "مرکز تخصیص داده نشده";
    return center.name;
  }


  removeFromWatchList() {
    this.isLoadingWatchList.next(true)
    this.tabletDetailService.deleteFromWatchList(this.tabletId)
      .pipe(
        map(res => {
          this.toastr.success('تبلت از لیست تحت نظر ها حذف شد!', 'عملیات موفق');
        }),
        catchError((err) => {
          this.toastr.error('مشکلی در ذخیره سرور به وجود آمد، دوباره تلاش کنید.', 'خطا!');
          return of(undefined);
        }),
        finalize(() => {
          this.isLoadingWatchList.next(false)
          this.tabletDetailService.removeTabletDetails(this.tabletId)
          this.fetchTabletDetail(this.tabletId)
        })
      )
      .subscribe();
  }
  addToWatchList() {
    this.isLoadingWatchList.next(true)
    this.tabletDetailService.addToWatchList(this.tabletId)
      .pipe(
        map(res => {
          this.toastr.success('تبلت به لیست تحت نظر ها اضافه شد!', 'عملیات موفق');
        }),
        catchError((err) => {
          this.toastr.error('مشکلی در ذخیره سرور به وجود آمد، دوباره تلاش کنید.', 'خطا!');
          return of(undefined);
        }),
        finalize(() => {
          this.isLoadingWatchList.next(false)
          this.tabletDetailService.removeTabletDetails(this.tabletId)
          this.fetchTabletDetail(this.tabletId)
        })
      ).subscribe();
  }

  openAssignCenterModal() {
    this.currentCenter = this.response.center;
    this.isCenterModalVisible = true;
  }

  openTabletArchiveModal() {
    this.restoreMode = false;
    this.archiveModalVisible = true;
  }

  openTabletRestoreModal() {
    this.restoreMode = true;
    this.archiveModalVisible = true;
  }


  openAssignInternalIdentifierModal() {
    this.currentIdentifier = this.response.identifier;
    this.isIdentifierModalVisible = true;
  }

  handleArchiveUserConfirm() {
    this.tabletDetailService.archiveTablet(this.tabletId)
      .pipe(
        map(res => {
          this.toastr.success('آرشیو تبلت انجام شد!', 'عملیات موفق');
          return res;
        }),
        catchError((err) => {
          // Handle the error if any
          this.toastr.error('مشکلی در ذخیره سرور به وجود آمد، دوباره تلاش کنید.', 'خطا!');
          return of(undefined);
        }),
        finalize(() => {
          this.tabletDetailService.removeTabletDetails(this.tabletId)
          this.fetchTabletDetail(this.tabletId)
        })
      ).subscribe();
    this.resetState();
  }


  handleRestoreUserConfirm() {
    this.tabletDetailService.restoreTablet(this.tabletId)
      .pipe(
        map(res => {
          this.toastr.success('بازگردانی تبلت انجام شد!', 'عملیات موفق');
          return res;
        }),
        catchError((err) => {
          // Handle the error if any
          this.toastr.error('مشکلی در ذخیره سرور به وجود آمد، دوباره تلاش کنید.', 'خطا!');
          return of(undefined);
        }),
        finalize(() => {
          this.tabletDetailService.removeTabletDetails(this.tabletId)
          this.fetchTabletDetail(this.tabletId)
        })
      ).subscribe();
    this.resetState();
  }

  handleAssignCenterConfirm(centerId: string | null) {
    this.tabletService.assignTabletToCenter(this.tabletId, centerId).pipe(
      map(res => {
        if (res) {
          // Show success toast
          this.toastr.success('تبلت با موفقیت به مرکز تخصیص داده شد.', 'عملیات موفق');
        }
        return res;
      }),
      catchError((err) => {
        // Handle the error if any
        this.toastr.error('مشکلی در ذخیره سرور به وجود آمد، دوباره تلاش کنید.', 'خطا!');
        return of(undefined);
      }),
      finalize(() => {
        this.tabletDetailService.removeTabletDetails(this.tabletId);
        this.fetchTabletDetail(this.tabletId);
        this.resetState();
      })
    ).subscribe();

  }

  handleAssignIdentifierConfirm(tabletIdentifier: string | null) {
    this.tabletService.assignIdentifier(this.tabletId, tabletIdentifier).pipe(
      map(res => {
        if (res) {
          // Show success toast
          this.toastr.success('شناسه داخلی وارد شده به تبلت داده شد.', 'عملیات موفق');
        }
        return res;
      }),
      catchError((err) => {
        // Handle the error if any
        this.toastr.error('مشکلی در ذخیره سرور به وجود آمد، دوباره تلاش کنید.', 'خطا!');
        return of(undefined);
      }),
      finalize(() => {
        this.tabletDetailService.removeTabletDetails(this.tabletId);
        this.fetchTabletDetail(this.tabletId);
        this.resetState();
      })
    ).subscribe();

  }

  private resetState() {
    this.archiveModalVisible = false;
    this.currentIdentifier = null;
    this.isCenterModalVisible = false;
    this.isIdentifierModalVisible = false;
  }
}



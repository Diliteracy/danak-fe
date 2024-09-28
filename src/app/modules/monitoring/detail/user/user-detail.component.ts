import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from "@angular/router";
import {BehaviorSubject, of} from "rxjs";
import {UserDetailService} from "./service/user-detail.service";
import {catchError, finalize, map} from "rxjs/operators";
import {ToastrService} from "ngx-toastr";
import {UserService} from "../../list/user/service/user.service";

@Component({
  selector: 'app-user-progress-detail',
  templateUrl: './user-detail.component.html',
  styleUrl: './user-detail.component.scss'
})
export class UserDetailComponent implements OnInit {
  userId: string;
  isLoadingSubject: BehaviorSubject<boolean>;
  isLoadingWatchList: BehaviorSubject<boolean>;
  response: any = null; // Initialize response as an empty object
  restoreMode = false;
  currentRecoveryPhrase: string | null;
  currentDescription: string | null;
  archiveModalVisible = false;
  recoveryModalVisible = false;
  descriptionModalVisible = false;

  constructor(private route: ActivatedRoute, private userDetailService: UserDetailService, private userListService:UserService, private toastr: ToastrService) {
    this.isLoadingSubject = new BehaviorSubject<boolean>(true);
    this.isLoadingWatchList = new BehaviorSubject<boolean>(false);
  }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.userId = params['id'];
      if (this.userId) {
        this.isLoadingSubject.next(true)
        this.fetchUserDetails(this.userId);
      }
    });

  }

  private fetchUserDetails(userId:any) {
    this.userDetailService.fetchUserDetails(userId)
      .pipe(
        map(res => {
          this.response = res;
          this.currentDescription = res.description;
          this.currentRecoveryPhrase = res.recoveryPhrase;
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

  lastActivityTimeStamp(activities: any): string {
    if (!Array.isArray(activities) || activities.length === 0) {
      return '';
    }

    let maxIdActivity = activities[0];

    for (let i = 1; i < activities.length; i++) {
      if (activities[i].id > maxIdActivity.id) {
        maxIdActivity = activities[i];
      }
    }
    return maxIdActivity.createTimeStamp;
  }

  resolveAddress(tablet: any) {
    if (!tablet?.center) {
      return "موقعیت مکانی نامشخص"
    }
    return tablet?.center?.country + " - " + tablet?.center?.city
  }

  resolveTablet(tablet: any) {
    if (!tablet?.identifier)
      return "تبلت رجیستر نشده";
    return tablet?.identifier;
  }

  resolveVersion(activities: any) {
    let notFound = "قدیمی تر از 0.67";
    if (!Array.isArray(activities) || activities.length === 0) {
      return notFound;
    }

    for (let i = activities.length - 1; i >= 0; i--) {
      const activity = activities[i];
      if (activity.version) {
        return activity.version;
      }
    }

    return notFound;
  }

  public percentCompletedActivities(activities: any[]) {
    if (!Array.isArray(activities) || activities.length === 0) {
      return 0; // Return 0 if the input is invalid or empty
    }
    const groupedAndFilteredActivities = this.groupActivities(activities);
    let completedSum = groupedAndFilteredActivities.reduce((sum, activity) => sum + activity.completed, 0);
    let totalSum = groupedAndFilteredActivities.reduce((sum, activity) => sum + activity.total, 0);
    return Math.round((completedSum / totalSum) * 100)
  }

  public sumCompletedActivities(activities: any[]) {
    if (!Array.isArray(activities) || activities.length === 0) {
      return 0;
    }
    const groupedAndFilteredActivities = this.groupActivities(activities);
    return groupedAndFilteredActivities.reduce((sum, activity) => sum + activity.completed, 0);
  }

  public groupActivities(activities: any[]) {
    if (!Array.isArray(activities) || activities.length === 0) {
      return [];
    }

    const groupedActivities = activities.reduce((groups, activity) => {
      const groupName = activity.uniqueName;
      groups[groupName] = (groups[groupName] || []).concat(activity);
      return groups;
    }, {});

    return Object.values(groupedActivities)
      .map((groupActivities: any) => groupActivities.reduce((max: any, activity: any) => (max.completed > activity.completed ? max : activity)))
      .filter((activity) => activity);
  }

  removeFromWatchList() {
    this.isLoadingWatchList.next(true)
    this.userDetailService.deleteFromWatchList(this.userId)
      .pipe(
        map(res => {
          this.toastr.success('کودک از لیست تحت نظر ها حذف شد!', 'عملیات موفق');
        }),
        catchError((err) => {
          this.toastr.error('مشکلی در ذخیره سرور به وجود آمد، دوباره تلاش کنید.', 'خطا!');
          return of(undefined);
        }),
        finalize(() => {
          this.isLoadingWatchList.next(false)
          this.userDetailService.removeUserDetails(this.userId)
          this.fetchUserDetails(this.userId)
        })
      )
      .subscribe();
  }
  addToWatchList() {
    this.isLoadingWatchList.next(true)
    this.userDetailService.addToWatchList(this.userId)
      .pipe(
        map(res => {
          this.toastr.success('کودک به لیست تحت نظر ها اضافه شد!', 'عملیات موفق');
        }),
        catchError((err) => {
          this.toastr.error('مشکلی در ذخیره سرور به وجود آمد، دوباره تلاش کنید.', 'خطا!');
          return of(undefined);
        }),
        finalize(() => {
          this.isLoadingWatchList.next(false)
          this.userDetailService.removeUserDetails(this.userId)
          this.fetchUserDetails(this.userId)
        })
      )
      .subscribe();
  }


  openUserArchiveModal() {
    this.restoreMode = false;
    this.archiveModalVisible = true;
  }


  openUserRestoreModal() {
    this.restoreMode = true;
    this.archiveModalVisible = true;
  }

  openUserRecoveryPhraseModal() {
    this.recoveryModalVisible = true;
  }

  handleRecoveryUserConfirm(inputString: any) {
    this.userListService.setRecoveryPhrase(this.userId,inputString).pipe(
      map(res => {
        this.toastr.success('عبارت بازیابی برای کودک فعال شد.', 'عملیات موفق');
        return res;
      }),
      catchError((err) => {
        // Handle the error if any
        this.toastr.error('مشکلی در ذخیره سرور به وجود آمد، دوباره تلاش کنید.', 'خطا!');
        return of(undefined);
      }),
      finalize(() => {
        this.userDetailService.removeUserDetails(this.userId)
        this.fetchUserDetails(this.userId)
      })
    ).subscribe();
    this.resetState();
  }


  handleArchiveUserConfirm() {
    this.userListService.archiveUser(this.userId)
      .pipe(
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
          this.userDetailService.removeUserDetails(this.userId)
          this.fetchUserDetails(this.userId)
        })
      ).subscribe();
    this.resetState();
  }


  handleDescriptionUserConfirm(inputString: any) {
    this.userListService.setDescription(this.userId,inputString).pipe(
      map(res => {
        this.toastr.success('توضیحات برای کودک اعمال شد.', 'عملیات موفق');
        return res;
      }),
      catchError((err) => {
        // Handle the error if any
        this.toastr.error('مشکلی در ذخیره سرور به وجود آمد، دوباره تلاش کنید.', 'خطا!');
        return of(undefined);
      }),
      finalize(() => {
        this.userDetailService.removeUserDetails(this.userId)
        this.fetchUserDetails(this.userId)
      })
    ).subscribe();
    this.resetState();
  }

  handleRestoreUserConfirm() {
    this.userListService.restoreUser(this.userId)
      .pipe(
        map(res => {
          this.toastr.success('بازگردانی کودک انجام شد!', 'عملیات موفق');
          return res;
        }),
        catchError((err) => {
          // Handle the error if any
          this.toastr.error('مشکلی در ذخیره سرور به وجود آمد، دوباره تلاش کنید.', 'خطا!');
          return of(undefined);
        }),
        finalize(() => {
          this.userDetailService.removeUserDetails(this.userId)
          this.fetchUserDetails(this.userId)
        })
      ).subscribe();
    this.resetState();
  }

  private resetState() {
    this.archiveModalVisible = false;
    this.recoveryModalVisible = false;
    this.descriptionModalVisible = false;
  }

  openDescriptionPhraseModal() {
    this.descriptionModalVisible = true;
  }
}

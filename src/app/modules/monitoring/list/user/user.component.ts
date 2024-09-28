import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {BehaviorSubject, Observable, of} from "rxjs";
import {PageEvent} from "@angular/material/paginator";
import {catchError, finalize, map} from "rxjs/operators";
import {UserService} from "./service/user.service";
import {ToastrService} from "ngx-toastr";

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrl: './user.component.scss'
})
export class UserComponent implements OnInit {
  userList: any[] = [];
  totalPages: number = 0;
  totalElements: number = 0;
  firstPage: boolean = false;
  lastPage: boolean = false;
  currentPage: number = 1;
  pageSize: number = 10;
  searchQuery: string = '';
  isLoading$: Observable<boolean>;
  isLoadingSubject: BehaviorSubject<boolean>;
  private lastPageEvent: PageEvent;

  constructor(private userService: UserService, private cdr: ChangeDetectorRef, private toastr: ToastrService) {
    this.isLoadingSubject = new BehaviorSubject<boolean>(false);
    this.isLoading$ = this.isLoadingSubject.asObservable();
    this.lastPageEvent = {
      pageIndex: 0,            // Assuming first page
      pageSize: this.pageSize,            // Default page size
      length: this.pageSize,               // Total number of items (could be 0 or a known value)
      previousPageIndex: 0     // Since it's the initial state
    };
  }

  ngOnInit(): void {
    this.fetchData();
  }

  onPageChange(event: PageEvent): void {
    this.lastPageEvent = event;
    this.pageSize = event.pageSize;
    this.currentPage = event.pageIndex + 1;
    this.fetchData();
  }

  private fetchData() {
    this.userService.fetchUsers(undefined, undefined, this.currentPage, this.pageSize, this.searchQuery)
      .pipe(
        map(res => {
          this.totalPages = res.totalPages;
          this.totalElements = res.totalElements;
          this.pageSize = res.size;
          this.userList = res.content;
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

  onArchiveUserConfirm(currentUserId: any) {
    this.userService.archiveUser(currentUserId).pipe(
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

  onRestoreUserConfirm(currentUserId: any) {
    this.userService.restoreUser(currentUserId).pipe(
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
        this.onPageChange(this.lastPageEvent)
      })
    ).subscribe();
  }

  onRecoveryPhraseUserConfirm(obj:{ userId: string, inputString: any }) {
    this.userService.setRecoveryPhrase(obj.userId,obj.inputString).pipe(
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
        this.onPageChange(this.lastPageEvent)
      })
    ).subscribe();
  }
}

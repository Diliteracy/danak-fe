import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {PageEvent} from "@angular/material/paginator";
import {CenterService} from "../../center/service/center.service";
import {catchError, finalize, map} from "rxjs/operators";
import {of} from "rxjs";
import {TabletService} from "../service/tablet.service";
import {ToastrService} from "ngx-toastr";

@Component({
  selector: 'app-tables-tablet',
  templateUrl: './tables-tablet.component.html',
})
export class TablesTabletComponent implements OnInit {
  @Input() tabletList: any[] = [];
  @Input() centerList: any[] = [];
  @Input() totalPages: number = 0;
  @Input() totalElements: number = 0;
  @Input() firstPage: boolean = false;
  @Input() lastPage: boolean = false;
  @Input() currentPage: number = 1;
  @Input() pageSize: number = 10;
  @Input() searchQuery: string = '';
  @Output() pageChange: EventEmitter<PageEvent> = new EventEmitter<PageEvent>();
  currentTabletId: number | null;
  protected currentCenter: string | null;
  currentIdentifier: string | null;
  isCenterModalVisible = false;
  isIdentifierModalVisible = false;
  private lastPageEvent: PageEvent;

  constructor(private tabletService: TabletService, private centerService: CenterService, private toastr: ToastrService) {
  }

  ngOnInit(): void {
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

  handleAssignCenterConfirm(centerId: string | null) {
    this.tabletService.assignTabletToCenter(this.currentTabletId, centerId).pipe(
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
        this.resetModalState();
      })
    ).subscribe();

  }

  handleAssignIdentifierConfirm(tabletIdentifier: string | null) {
    this.tabletService.assignIdentifier(this.currentTabletId, tabletIdentifier).pipe(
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
        this.resetModalState();
      })
    ).subscribe();

    // Handle the confirmed option here
    this.resetModalState();
  }

  onPageChange(event: PageEvent): void {
    this.lastPageEvent = event;
    this.pageChange.emit(event);
  }

  openTabletAssignCenterModal(tabletId: number | null, centerId: string | null) {
    this.currentTabletId = tabletId;
    this.currentCenter = centerId;
    this.isCenterModalVisible = true;
  }

  openTabletAssignIdentifierModal(tabletId: number | null, identifier: string | null) {
    this.currentTabletId = tabletId;
    this.currentIdentifier = identifier;
    this.isIdentifierModalVisible = true;
  }

  resetModalState() {
    this.currentTabletId = null;
    this.currentIdentifier = null;
    this.isCenterModalVisible = false;
    this.isIdentifierModalVisible = false;
    this.pageChange.emit(this.lastPageEvent);
  }
}

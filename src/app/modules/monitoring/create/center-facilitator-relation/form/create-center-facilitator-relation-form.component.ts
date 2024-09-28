import {ChangeDetectorRef, Component, OnDestroy, OnInit} from '@angular/core';
import {BehaviorSubject, of, Subscription} from 'rxjs';
import {CreateCenterService} from "../../center/service/create-center.service";
import {ToastrService} from "ngx-toastr";
import {CenterService} from "../../../list/center/service/center.service";
import {FacilitatorService} from "../../../list/facilitator/service/facilitator.service";
import {catchError, finalize, map} from "rxjs/operators";
import {NgForm} from "@angular/forms";
import {CenterFacilitatorService} from "../../../list/center-facilitator-relation/service/center-facilitator.service";
import {CreateCenterFacilitatorRelationService} from "../service/center-facilitator-relation.service";

@Component({
  selector: 'app-create-center-facilitator-relation-form',
  templateUrl: './create-center-facilitator-relation-form.component.html',
})
export class CreateCenterFacilitatorRelationFormComponent implements OnInit, OnDestroy {
  isLoadingCenters$: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
  isLoadingFacilitators$: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
  isLoading$: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
  isLoading: boolean;
  protected submitPressed: boolean = false;
  private unsubscribe: Subscription[] = [];
  protected centers: any;
  protected facilitators: any;
  selectedCenter: number;
  selectedFacilitator: number;
  selectedRelationType: string = "";

  constructor(private cdr: ChangeDetectorRef, private centerService: CenterService,
              private facilitatorService: FacilitatorService, private service: CreateCenterFacilitatorRelationService,
              private toastr: ToastrService) {
    const loadingSubscr = this.isLoading$
      .asObservable()
      .subscribe((res) => (this.isLoading = res));
    this.unsubscribe.push(loadingSubscr);
    const centerLoadingSubscr = this.isLoadingCenters$
      .asObservable()
      .subscribe((res) => (this.isLoading = res));
    const facilitatorLoadingSubscr = this.isLoadingFacilitators$
      .asObservable()
      .subscribe((res) => (this.isLoading = res));
    this.unsubscribe.push(facilitatorLoadingSubscr);
  }

  ngOnInit(): void {
    this.isLoadingCenters$.next(true);
    this.isLoadingFacilitators$.next(true);
    this.centerService.fetchCenterList(1, 10000, '').pipe(
      map(res => {
        if (res) {
          this.centers = res.content.map((center: any) => ({
            ...center,
            displayName: `${center.name} - ${center.city}`
          }));
        }
        return res;
      }),
      catchError((err) => {
        return of(undefined);
      }),
      finalize(() => {
        this.isLoadingCenters$.next(false);
        this.cdr.detectChanges();
      })
    ).subscribe();

    this.facilitatorService.fetchFacilitators(undefined, undefined, 1, 1000, '').pipe(
      map(res => {
        if (res) {
          this.facilitators = res.content.map((facilitator: any) => ({
            ...facilitator,
            displayName: `${facilitator.name} ${facilitator.familyName} - ${facilitator.city}`
          }));
        }
        return res;
      }),
      catchError((err) => {
        return of(undefined);
      }),
      finalize(() => {
        this.isLoadingFacilitators$.next(false);
        this.cdr.detectChanges();
      })
    ).subscribe();
  }

  saveSettings(centerFacilitatorRelationForm: NgForm) {
    this.submitPressed = true;
    if (this.selectedCenter && this.selectedFacilitator && this.selectedRelationType != '') {
      this.isLoading$.next(true);
      this.service.postCenterFacilitatorRelation(
        this.selectedCenter,
        this.selectedFacilitator,
        this.selectedRelationType
      ).pipe(
        map(res => {
          if (res) {
            // Show success toast
            this.toastr.success('رابطه جدید با موفقیت اضافه شد!', 'عملیات موفق');
          }
          return res;
        }),
        catchError((err) => {
          // Handle the error if any
          this.toastr.error('مشکلی در ذخیره سرور به وجود آمد، دوباره تلاش کنید.', 'خطا!');
          return of(undefined);
        }),
        finalize(() => {
          this.isLoading$.next(false);
          this.cdr.detectChanges();
        })
      ).subscribe();
    }
  }

  ngOnDestroy() {
    this.unsubscribe.forEach((sb) => sb.unsubscribe());
  }
}

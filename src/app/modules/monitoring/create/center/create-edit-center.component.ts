import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from "@angular/router";
import {BehaviorSubject, of} from "rxjs";
import {CenterDetailService} from "../../detail/center/service/center-detail.service";
import {catchError, finalize, map} from "rxjs/operators";

@Component({
  selector: 'app-create-edit-center',
  templateUrl: './create-edit-center.component.html',
  styleUrl: './create-edit-center.component.scss'
})
export class CreateEditCenterComponent implements OnInit {
  centerId: string;
  isLoadingSubject: BehaviorSubject<boolean>;
  name: any = null;
  city: any = null;
  country: any = null;
  archived: any = null;
  centerType: any = null;
  latitude: any = null;
  longitude: any = null;

  constructor(private route: ActivatedRoute, private centerService: CenterDetailService) {
    this.isLoadingSubject = new BehaviorSubject<boolean>(true);
  }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.centerId = params['id'];
      if (this.centerId) {
        this.fetchCenter();
      } else this.isLoadingSubject.next(false)
    });
  }

  private fetchCenter() {
    this.centerService.fetchCenter(this.centerId).pipe(map((res: any) => {
        this.name = res.name;
        this.city = res.city;
        this.country = res.country;
        this.archived = res.archived;
        this.centerType = res.centerType;
        this.latitude = res.latitude;
        this.longitude = res.longitude;
      }),
      catchError((err) => {
        return of(undefined);
      }),
      finalize(() => {
        this.isLoadingSubject.next(false)
      })).subscribe();
  }
}

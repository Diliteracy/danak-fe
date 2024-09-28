import {Component, OnInit} from '@angular/core';
import {BehaviorSubject, of} from "rxjs";
import {catchError, finalize, map} from "rxjs/operators";
import {DashboardService} from "./service/dashboard.service";
import {CenterService} from "../list/center/service/center.service";

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements OnInit {
  isLoadingSubject: BehaviorSubject<boolean>;
  dashboardResponse: any = null;
  tablets: any = null;
  users: any = null;
  totalUsers: number = 0;
  centersForMap: any;

  constructor(private dashboardService: DashboardService,private centerService:CenterService) {
    this.isLoadingSubject = new BehaviorSubject<boolean>(true);
  }

  ngOnInit(): void {
    this.isLoadingSubject.next(true)
    this.dashboardService.fetchDashboard()
      .pipe(map(res => {
          this.dashboardResponse = res;
        }),
        catchError((err) => {
          return of(undefined);
        }),
        finalize(() => {
          this.isLoadingSubject.next(false)
        }))
      .subscribe();
    this.dashboardService.fetchUsers()
      .pipe(map(res => {
          this.users = res.content;
          this.totalUsers = res.totalElements;
        }),
        catchError((err) => {
          return of(undefined);
        }),
        finalize(() => {
          this.isLoadingSubject.next(false)
        }))
      .subscribe();
    this.dashboardService.fetchTablets()
      .pipe(map(res => {
          this.tablets = res.content;
        }),
        catchError((err) => {
          return of(undefined);
        }),
        finalize(() => {
          this.isLoadingSubject.next(false)
        }))
      .subscribe();
    this.centerService.fetchCenterList(0, 99999999, '')
      .pipe(
        map(res => {
          this.centersForMap = res.content.filter((it:any)=>it.latitude && it.longitude).map((it: any) => {
            return {
              name: it.name,
              lat: it.latitude,
              lng: it.longitude
            }
          });
        }),
        catchError((err) => {
          console.error('err', err);
          return of(undefined);
        }),
        finalize(() => {
          this.isLoadingSubject.next(false);
        })
      )
      .subscribe();
  }
}

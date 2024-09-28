import {ChangeDetectorRef, Component, input, OnInit} from '@angular/core';
import {BehaviorSubject, of} from "rxjs";
import {catchError, finalize, map} from "rxjs/operators";
import {CenterService} from "../../list/center/service/center.service";
import {PageEvent} from "@angular/material/paginator";

type Facilitator = {
  id: string;
  image: string;
  title: string;
  link: string;
};

@Component({
  selector: 'app-center-drawer',
  templateUrl: './center-drawer.component.html',
})
export class CenterDrawerComponent implements OnInit {
  allCenters: ReadonlyArray<Facilitator> = [];
  isLoadingSubject: BehaviorSubject<boolean>;
  searchQuery: string = '';

  constructor(
    private centerService: CenterService,
    private cdr: ChangeDetectorRef
  ) {
    this.isLoadingSubject = new BehaviorSubject<boolean>(false);
  }


  ngOnInit(): void {
    this.fetchData();
  }

  private fetchData() {
    this.allCenters = [];
    this.centerService.fetchCenterList(1, 1000, this.searchQuery)
      .pipe(
        map(res => {
          this.allCenters = res.content.map((fac: any) => {
            return {
              id: fac.id,
              image: './assets/media/avatars/center.png',
              title: fac.name,
              link: fac.city.concat(' ').concat(fac.country),
            }
          });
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

  onSearchChange(input: string): void {
    this.searchQuery = input;
    this.fetchData();
  }
}

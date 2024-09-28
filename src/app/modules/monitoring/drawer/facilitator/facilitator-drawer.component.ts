import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {BehaviorSubject, of} from "rxjs";
import {FacilitatorService} from "../../list/facilitator/service/facilitator.service";
import {catchError, finalize, map} from "rxjs/operators";

type Facilitator = {
  id: string;
  image: string;
  title: string;
  link: string;
};

@Component({
  selector: 'app-facilitators-drawer',
  templateUrl: './facilitator-drawer.component.html',
})
export class FacilitatorDrawerComponent implements OnInit {
  allFacilitators: ReadonlyArray<Facilitator> = [];
  isLoadingSubject: BehaviorSubject<boolean>;
  searchQuery: string = '';
  constructor(
    private facilitatorService:FacilitatorService,
    private cdr: ChangeDetectorRef
  ) {
    this.isLoadingSubject = new BehaviorSubject<boolean>(false);
  }


  ngOnInit(): void {    this.fetchData();
  }

  private fetchData() {
    this.allFacilitators = [];
    this.facilitatorService.fetchFacilitators(undefined, undefined, 1, 100, this.searchQuery)
      .pipe(
        map(res => {
          this.allFacilitators = res.content.map((fac:any) =>{
            return {
              id: fac.id,
              image: './assets/media/avatars/facilitator.png',
              title: fac.name.concat(' ').concat(fac.familyName),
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

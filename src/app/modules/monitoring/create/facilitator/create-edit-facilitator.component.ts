import { Component, OnInit } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { BehaviorSubject, of } from "rxjs";
import { FacilitatorDetailService } from "../../detail/facilitator/service/facilitator-detail.service";
import { catchError, finalize, map } from "rxjs/operators";

@Component({
  selector: "app-create-edit-facilitator",
  templateUrl: "./create-edit-facilitator.component.html",
  styleUrl: "./create-edit-facilitator.component.scss"
})
export class CreateEditFacilitatorComponent implements OnInit {
  facilitatorId: string;
  isLoadingSubject: BehaviorSubject<boolean>;
  res: any;

  constructor(private route: ActivatedRoute, private facilitatorService: FacilitatorDetailService) {
    this.isLoadingSubject = new BehaviorSubject<boolean>(true);
  }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.facilitatorId = params["id"];
      if (this.facilitatorId) {
        this.fetchFacilitator();
      } else this.isLoadingSubject.next(false);
    });
  }

  private fetchFacilitator() {
    this.isLoadingSubject.next(true);
    this.facilitatorService.fetchFacilitatorUser(this.facilitatorId).pipe(map((res: any) => {
        this.res = res;
      }),
      catchError((err) => {
        return of(undefined);
      }),
      finalize(() => {
        this.isLoadingSubject.next(false);
      })).subscribe();
  }
}

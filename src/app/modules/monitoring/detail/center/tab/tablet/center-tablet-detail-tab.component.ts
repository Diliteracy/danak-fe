import {Component, OnInit} from '@angular/core';
import {catchError, finalize, map} from "rxjs/operators";
import {BehaviorSubject, of} from "rxjs";
import {ActivatedRoute} from "@angular/router";
import {CenterDetailService} from "../../service/center-detail.service";
import {UserDetailService} from "../../../user/service/user-detail.service";

@Component({
  selector: 'app-center-tablet-detail-tab',
  templateUrl: './center-tablet-detail-tab.component.html',
  styleUrl: './center-tablet-detail-tab.component.scss'
})
export class CenterTabletDetailTabComponent implements OnInit{
  data: any;
  centerId: string | null;

  constructor(private route: ActivatedRoute, private centerDetailService: CenterDetailService) {
  }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.centerId = params['id'];
      if (this.centerId) {
        this.centerDetailService.fetchCenterDetails(this.centerId).subscribe(data => {
          this.data = data;
        });
      }
    });
  }
}

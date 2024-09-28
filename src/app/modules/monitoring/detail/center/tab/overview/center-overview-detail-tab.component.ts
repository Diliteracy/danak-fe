import { Component } from '@angular/core';
import {ActivatedRoute} from "@angular/router";
import {CenterDetailService} from "../../service/center-detail.service";

@Component({
  selector: 'app-center-overview-detail-tab',
  templateUrl: './center-overview-detail-tab.component.html',
  styleUrl: './center-overview-detail-tab.component.scss'
})
export class CenterOverviewDetailTabComponent {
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

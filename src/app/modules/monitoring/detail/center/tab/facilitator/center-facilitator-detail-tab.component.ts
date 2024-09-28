import { Component } from '@angular/core';
import {ActivatedRoute} from "@angular/router";
import {CenterDetailService} from "../../service/center-detail.service";

@Component({
  selector: 'app-center-facilitator-detail-tab',
  templateUrl: './center-facilitator-detail-tab.component.html',
  styleUrl: './center-facilitator-detail-tab.component.scss'
})
export class CenterFacilitatorDetailTabComponent {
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

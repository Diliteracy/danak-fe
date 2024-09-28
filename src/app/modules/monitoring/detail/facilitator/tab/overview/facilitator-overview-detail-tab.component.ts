import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from "@angular/router";
import {FacilitatorDetailService} from "../../service/facilitator-detail.service";

@Component({
  selector: 'app-facilitator-overview-detail-tab',
  templateUrl: './facilitator-overview-detail-tab.component.html',
  styleUrl: './facilitator-overview-detail-tab.component.scss'
})
export class FacilitatorOverviewDetailTabComponent implements OnInit{
  data: any;
  facilitatorId: string | null;

  constructor(private route: ActivatedRoute, private facilitatorDetailService: FacilitatorDetailService) {
  }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.facilitatorId = params['id'];
      if (this.facilitatorId) {
        this.facilitatorDetailService.fetchFacilitatorDetails(this.facilitatorId).subscribe(data => {
          this.data = data;
        });
      }
    });
  }

}
